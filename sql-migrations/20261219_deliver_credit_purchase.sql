create or replace function public.deliver_credit_purchase(p_purchase_id uuid, p_note text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_purchase public.credit_purchases%rowtype;
  v_count int;
begin
  select * into v_purchase
  from public.credit_purchases
  where id = p_purchase_id
  for update;

  if not found then
    raise exception 'purchase % not found', p_purchase_id;
  end if;

  if v_purchase.status::text <> 'paid' then
    raise exception 'purchase % is not paid', p_purchase_id;
  end if;

  select count(*) into v_count
  from public.credit_lots
  where purchase_id = p_purchase_id;

  if v_count < v_purchase.credits then
    insert into public.credit_lots (user_id, purchase_id, expires_at, source)
    select v_purchase.user_id,
           p_purchase_id,
           coalesce(v_purchase.paid_at, now()) + v_purchase.expiry_days * interval '24 hours',
           'purchase'
    from generate_series(1, v_purchase.credits - v_count);
  end if;

  if not exists (
    select 1 from public.credit_transactions
    where user_id = v_purchase.user_id
      and type::text = 'purchase'
      and note = p_note
  ) then
    insert into public.credit_transactions (user_id, type, amount, note)
    values (v_purchase.user_id, 'purchase', v_purchase.credits, p_note);
  end if;
end;
$$;

revoke all on function public.deliver_credit_purchase(uuid, text) from public, anon, authenticated;
grant execute on function public.deliver_credit_purchase(uuid, text) to service_role;
