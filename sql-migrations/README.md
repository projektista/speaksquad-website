# Migrations SQL

(a) Os arquivos desta pasta (`sql-migrations/`) e os de `supabase/migrations/` servem apenas de registro histórico. Nada é aplicado automaticamente pelo deploy.

(b) O painel do Supabase é a fonte da verdade. As alterações de banco são feitas à mão por lá. Se um arquivo do repositório divergir do banco, vale o banco.

(c) Em produção, a definição da view `v_user_credit_summary` parte de `profiles` (não de `auth.users`) e só conta lotes com `status = 'available'` e `expires_at > now()`. O arquivo `supabase/migrations/20260715093842_*.sql` ainda mostra a versão antiga.

(d) Em produção também existem políticas de RLS nas tabelas `profiles` e `lessons` que não aparecem nas migrations do repositório. Consulte o painel do Supabase antes de assumir o que está ativo.

(e) A função public.deliver_credit_purchase(uuid, text) existe no banco real (criada em 19/12/2026, security definer, só service_role executa) e é chamada pelo webhook do Stripe para entregar créditos de forma atômica. O arquivo deliver_credit_purchase.sql é só registro.
