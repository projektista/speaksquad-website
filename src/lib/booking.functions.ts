import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { LEGAL_VERSION } from "@/lib/legal-version";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";

type ProfilesUpdate = Database["public"]["Tables"]["profiles"]["Update"];
type LessonsInsert = Database["public"]["Tables"]["lessons"]["Insert"];

/**
 * Returns the current student's credit summary and next upcoming lesson.
 */
export const getMyOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;

    const [summaryRes, nextLessonRes, totalRes] = await Promise.all([
      supabase
        .from("v_user_credit_summary")
        .select("available, reserved, next_expiration")
        .eq("user_id", userId)
        .maybeSingle(),
      supabase
        .from("lessons")
        .select("id, scheduled_at, mode, status")
        .eq("student_id", userId)
        .eq("status", "scheduled")
        .gte("scheduled_at", new Date().toISOString())
        .order("scheduled_at", { ascending: true })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("lessons")
        .select("id", { count: "exact", head: true })
        .eq("student_id", userId)
        .eq("status", "completed"),
    ]);

    return {
      available: summaryRes.data?.available ?? 0,
      reserved: summaryRes.data?.reserved ?? 0,
      nextExpiration: summaryRes.data?.next_expiration ?? null,
      nextLesson: nextLessonRes.data ?? null,
      totalCompleted: totalRes.count ?? 0,
    };
  });

export type CreditHistoryEntry = {
  key: string;
  kind: "purchase" | "grant" | "trial" | "previous" | "other";
  at: string;
  packageCode: string | null;
  amountJpy: number | null;
  total: number;
  remaining: number;
  used: number;
  reserved: number;
  expired: number;
  refunded: number;
  expiresAt: string;
};

/**
 * Credits the current student received (purchases, manual grants, earlier
 * balance), one entry per purchase/grant with how many were used, are left
 * or expired. Internal teacher notes are never returned.
 */
export const getMyCreditHistory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<CreditHistoryEntry[]> => {
    const { supabase, userId } = context;

    const { data: lots, error } = await supabase
      .from("credit_lots")
      .select("status, source, created_at, expires_at, purchase_id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw new Error("Falha ao carregar o histórico de créditos");

    const purchaseIds = Array.from(
      new Set((lots ?? []).map((l) => l.purchase_id).filter((v): v is string => !!v)),
    );
    const purchaseById = new Map<
      string,
      { package_code: string | null; amount_jpy: number | null; paid_at: string | null }
    >();
    if (purchaseIds.length > 0) {
      const { data: purchases } = await supabase
        .from("credit_purchases")
        .select("id, package_code, amount_jpy, paid_at")
        .in("id", purchaseIds);
      for (const pu of purchases ?? []) {
        purchaseById.set(pu.id, {
          package_code: pu.package_code ?? null,
          amount_jpy: pu.amount_jpy ?? null,
          paid_at: pu.paid_at ?? null,
        });
      }
    }

    const now = Date.now();
    const groups = new Map<string, CreditHistoryEntry>();
    for (const l of lots ?? []) {
      const kind: CreditHistoryEntry["kind"] = l.purchase_id
        ? "purchase"
        : l.source === "manual_grant"
          ? "grant"
          : l.source === "free_trial"
            ? "trial"
            : l.source === "migration"
              ? "previous"
              : "other";
      const key = l.purchase_id
        ? `p:${l.purchase_id}`
        : `${l.source}|${l.created_at}|${l.expires_at}`;
      let g = groups.get(key);
      if (!g) {
        const pu = l.purchase_id ? purchaseById.get(l.purchase_id) : undefined;
        g = {
          key,
          kind,
          at: pu?.paid_at ?? l.created_at,
          packageCode: pu?.package_code ?? null,
          amountJpy: pu?.amount_jpy ?? null,
          total: 0,
          remaining: 0,
          used: 0,
          reserved: 0,
          expired: 0,
          refunded: 0,
          expiresAt: l.expires_at,
        };
        groups.set(key, g);
      }
      g.total += 1;
      if (l.status === "consumed") g.used += 1;
      else if (l.status === "reserved") g.reserved += 1;
      else if (l.status === "refunded") g.refunded += 1;
      else if (l.status === "expired") g.expired += 1;
      else if (new Date(l.expires_at).getTime() > now) g.remaining += 1;
      else g.expired += 1;
    }

    return Array.from(groups.values()).sort(
      (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
    );
  });

/**
 * Returns the current student's lessons list (all statuses).
 */
export const getMyLessons = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase
      .from("lessons")
      .select("id, scheduled_at, mode, status")
      .eq("student_id", context.userId)
      .order("scheduled_at", { ascending: false })
      .limit(200);
    return data ?? [];
  });

/**
 * Returns the current user's profile (student self-view).
 */
export const getMyProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("profiles")
      .select(
        "id, name, bio, english_level, minecraft_gamertag, fortnite_nickname, birth_date, interests, learning_goal, preferred_lang",
      )
      .eq("id", context.userId)
      .maybeSingle();
    // Surface DB errors (e.g. missing GRANTs) instead of rendering an empty
    // form that looks like data loss.
    if (error) throw new Error(error.message);
    return data;
  });

const PROFILE_FIELDS = [
  "name",
  "bio",
  "english_level",
  "minecraft_gamertag",
  "fortnite_nickname",
  "birth_date",
  "interests",
  "learning_goal",
  "preferred_lang",
] as const;

type ProfileField = (typeof PROFILE_FIELDS)[number];
type MyProfileUpdateInput = Partial<Record<ProfileField, string>>;

const PROFILE_FIELD_MAX_LENGTH: Record<ProfileField, number> = {
  name: 200,
  bio: 2000,
  english_level: 200,
  minecraft_gamertag: 200,
  fortnite_nickname: 200,
  birth_date: 200,
  interests: 2000,
  learning_goal: 2000,
  preferred_lang: 200,
};

export const updateMyProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((raw: unknown): MyProfileUpdateInput => {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      throw new Error("Dados inválidos.");
    }
    const data = raw as Record<string, unknown>;
    const clean: MyProfileUpdateInput = {};
    for (const key of PROFILE_FIELDS) {
      const value = data[key];
      if (value === undefined) continue;
      if (typeof value !== "string") throw new Error(`Campo inválido: ${key}`);
      if (value.length > PROFILE_FIELD_MAX_LENGTH[key]) throw new Error(`Campo muito longo: ${key}`);
      clean[key] = value;
    }
    if (
      clean.preferred_lang !== undefined &&
      clean.preferred_lang !== "" &&
      clean.preferred_lang !== "pt" &&
      clean.preferred_lang !== "jp"
    ) {
      throw new Error("Idioma inválido.");
    }
    return clean;
  })
  .handler(async ({ data, context }) => {
    const patch: ProfilesUpdate = {};
    for (const key of PROFILE_FIELDS) {
      const value = data[key];
      if (value !== undefined) (patch as Record<string, string | null>)[key] = value || null;
    }
    const { error } = await context.supabase
      .from("profiles")
      .update(patch)
      .eq("id", context.userId);
    if (error) throw error;
    return { ok: true };
  });

/**
 * Returns whether the current user's profile has the fields required to book
 * a lesson: birth_date + at least one game gamertag. Checked at booking time
 * (not in the route gate) so signup stays friction-free.
 * Teachers/admins are always considered complete — they don't take lessons.
 */
export const getProfileCompletion = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [rolesRes, profRes] = await Promise.all([
      context.supabase.from("user_roles").select("role").eq("user_id", context.userId),
      context.supabase
        .from("profiles")
        .select("birth_date, minecraft_gamertag, fortnite_nickname, preferred_lang, terms_version")
        .eq("id", context.userId)
        .maybeSingle(),
    ]);
    // If the read itself fails, do NOT block the user on an infra error.
    if (profRes.error) {
      return {
        complete: true,
        isStaff: false,
        missing: [] as string[],
        hasMinecraft: true,
        hasFortnite: true,
        preferredLang: null as "jp" | "pt" | null,
        termsAccepted: true,
        error: profRes.error.message,
      };
    }
    const roles = (rolesRes.data ?? []).map((r: any) => r.role);
    const isStaff = roles.includes("teacher") || roles.includes("admin");
    const p = profRes.data;
    const hasMinecraft = Boolean(p?.minecraft_gamertag);
    const hasFortnite = Boolean(p?.fortnite_nickname);
    const missing: string[] = [];
    if (!isStaff) {
      if (!p?.birth_date) missing.push("birth_date");
      if (!hasMinecraft && !hasFortnite) missing.push("gamertag");
    }
    return {
      complete: missing.length === 0,
      isStaff,
      missing,
      hasMinecraft,
      hasFortnite,
      preferredLang: (p?.preferred_lang === "pt" || p?.preferred_lang === "jp"
        ? p.preferred_lang
        : null) as "jp" | "pt" | null,
      termsAccepted: p?.terms_version === LEGAL_VERSION,
      error: null as string | null,
    };
  });

/**
 * Public availability for booking: returns available slots (not yet booked)
 * across all teachers within [from, to). No auth required — RLS restricts to
 * status='available' AND starts_at>now().
 */
export const getAvailableSlotsRange = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { from: string; to: string }) => data)
  .handler(async ({ data, context }) => {
    const [slotsRes, lessonsRes] = await Promise.all([
      context.supabase
        .from("teacher_availability_slots")
        .select("id, starts_at, teacher_id, status")
        .eq("status", "available")
        .gte("starts_at", data.from)
        .lt("starts_at", data.to)
        .order("starts_at", { ascending: true }),
      // Admin client on purpose: RLS only lets a student see their own lessons,
      // but a slot booked by ANY student must disappear from the grid. Only the
      // time is read, no student data.
      supabaseAdmin
        .from("lessons")
        .select("scheduled_at")
        .in("status", ["scheduled"])
        .gte("scheduled_at", data.from)
        .lt("scheduled_at", data.to),
    ]);
    const taken = new Set((lessonsRes.data ?? []).map((l) => l.scheduled_at));
    const slots = (slotsRes.data ?? []).filter((s) => !taken.has(s.starts_at));
    return slots as Array<{ id: string; starts_at: string; teacher_id: string; status: string }>;
  });

export type SuggestedSlot = { id: string; starts_at: string; teacher_id: string };

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

function jstWeekdayHour(iso: string): { weekday: number; hour: number } {
  const d = new Date(new Date(iso).getTime() + JST_OFFSET_MS);
  return { weekday: d.getUTCDay(), hour: d.getUTCHours() };
}

/**
 * Suggests up to 3 open slots for the current student. Students with a
 * booking pattern get slots that match their usual weekday/hour; students
 * without enough history get the next open slots from the teacher's agenda.
 */
export const getSuggestedSlots = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ slots: SuggestedSlot[]; pattern: boolean }> => {
    const { supabase, userId } = context;
    const now = new Date();
    const from = now.toISOString();
    const to = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

    const [historyRes, slotsRes, takenRes] = await Promise.all([
      supabase
        .from("lessons")
        .select("scheduled_at")
        .eq("student_id", userId)
        .order("scheduled_at", { ascending: false })
        .limit(200),
      supabase
        .from("teacher_availability_slots")
        .select("id, starts_at, teacher_id")
        .eq("status", "available")
        .gte("starts_at", from)
        .lt("starts_at", to)
        .order("starts_at", { ascending: true })
        .limit(300),
      supabaseAdmin
        .from("lessons")
        .select("scheduled_at")
        .in("status", ["scheduled"])
        .gte("scheduled_at", from)
        .lt("scheduled_at", to),
    ]);

    const taken = new Set((takenRes.data ?? []).map((l) => l.scheduled_at));
    const available = ((slotsRes.data ?? []) as SuggestedSlot[]).filter(
      (s) => !taken.has(s.starts_at),
    );
    const history = historyRes.data ?? [];

    if (history.length < 3) {
      return { slots: available.slice(0, 3), pattern: false };
    }

    const weekdayCounts = new Map<number, number>();
    const hourCounts = new Map<number, number>();
    for (const h of history) {
      const { weekday, hour } = jstWeekdayHour(h.scheduled_at);
      weekdayCounts.set(weekday, (weekdayCounts.get(weekday) ?? 0) + 1);
      hourCounts.set(hour, (hourCounts.get(hour) ?? 0) + 1);
    }

    const scored = available.map((slot) => {
      const { weekday, hour } = jstWeekdayHour(slot.starts_at);
      const wd = weekdayCounts.get(weekday) ?? 0;
      const hr = hourCounts.get(hour) ?? 0;
      const near = (hourCounts.get(hour - 1) ?? 0) + (hourCounts.get(hour + 1) ?? 0);
      return { slot, score: wd * 3 + hr * 3 + near };
    });
    scored.sort(
      (a, b) => b.score - a.score || a.slot.starts_at.localeCompare(b.slot.starts_at),
    );
    const slots = scored
      .slice(0, 3)
      .map((x) => x.slot)
      .sort((a, b) => a.starts_at.localeCompare(b.starts_at));
    return { slots, pattern: true };
  });

/**
 * Books a lesson at a specific available slot. Reserves 1 credit (FIFO).
 */
export const bookLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { starts_at: string; mode: "minecraft" | "fortnite" }) => {
    if (!["minecraft", "fortnite"].includes(data.mode)) {
      throw new Error("Invalid mode");
    }
    return data;
  })
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    // Profile checkpoint: birth date + gamertag for the chosen game.
    const { data: prof } = await supabase
      .from("profiles")
      .select("birth_date, minecraft_gamertag, fortnite_nickname")
      .eq("id", userId)
      .maybeSingle();
    const tag =
      data.mode === "minecraft" ? prof?.minecraft_gamertag : prof?.fortnite_nickname;
    if (!prof?.birth_date || !tag) {
      throw new Error("PROFILE_INCOMPLETE");
    }

    // Ensure slot is still available & not double-booked
    const [{ data: slot }, { data: existing }] = await Promise.all([
      supabase
        .from("teacher_availability_slots")
        .select("id, teacher_id, status")
        .eq("starts_at", data.starts_at)
        .eq("status", "available")
        .maybeSingle(),
      // Admin client on purpose: see lessons of every student (RLS hides others').
      supabaseAdmin
        .from("lessons")
        .select("id")
        .eq("scheduled_at", data.starts_at)
        .in("status", ["scheduled"])
        .maybeSingle(),
    ]);
    if (!slot) throw new Error("Slot indisponível.");
    if (existing) throw new Error("Slot já reservado.");

    // Check available credit
    const { data: summary } = await supabase
      .from("v_user_credit_summary")
      .select("available")
      .eq("user_id", userId)
      .maybeSingle();
    if (!summary || (summary.available ?? 0) < 1) throw new Error("Sem créditos disponíveis.");

    // Insert lesson
    const insertRow: LessonsInsert = {
      student_id: userId,
      teacher_id: slot.teacher_id,
      scheduled_at: data.starts_at,
      duration_min: 50,
      mode: data.mode,
      status: "scheduled",
    };
    const { data: lesson, error: insErr } = await supabaseAdmin
      .from("lessons")
      .insert(insertRow)
      .select("id")
      .single();
    if (insErr?.code === "23505") throw new Error("Slot já reservado.");
    if (insErr || !lesson) throw new Error(insErr?.message ?? "Falha ao agendar");

    // Reserve credit lot (FIFO). Service role on purpose: the reservation and
    // the rollback below must not depend on student RLS policies. With the
    // student client the rollback delete did nothing and a failed reservation
    // left a ghost lesson without a reserved credit.
    const { error: rpcErr } = await supabaseAdmin.rpc("reserve_credit_lot", {
      _user_id: userId,
      _lesson_id: lesson.id,
    });
    if (rpcErr) {
      const { error: delErr } = await supabaseAdmin.from("lessons").delete().eq("id", lesson.id);
      if (delErr) console.error("bookLesson rollback failed", lesson.id, delErr.message);
      if (String(rpcErr.message).includes("NO_CREDITS_AVAILABLE")) {
        throw new Error("Sem créditos disponíveis.");
      }
      throw new Error("Falha ao reservar crédito");
    }

    return { ok: true, lessonId: lesson.id };
  });