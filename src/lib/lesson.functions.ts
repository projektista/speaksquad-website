import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

async function getRoles(ctx: { supabase: any; userId: string }) {
  const { data } = await ctx.supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", ctx.userId);
  return (data ?? []).map((r: { role: string }) => r.role as string);
}

/**
 * Lesson access: the student owner, the lesson's own teacher, or an admin.
 * `viewerIsTeacher` is true only for the lesson's teacher or an admin.
 */
function lessonAccess(
  roles: string[],
  lesson: { student_id: string; teacher_id: string | null },
  userId: string,
) {
  const isAdmin = roles.includes("admin");
  const isLessonTeacher = roles.includes("teacher") && lesson.teacher_id === userId;
  const allowed = isAdmin || isLessonTeacher || lesson.student_id === userId;
  return { allowed, viewerIsTeacher: isAdmin || isLessonTeacher };
}

async function assertParticipant(
  context: { supabase: any; userId: string },
  lessonId: string,
) {
  const { data: lesson, error } = await context.supabase
    .from("lessons")
    .select("id, student_id, teacher_id")
    .eq("id", lessonId)
    .maybeSingle();
  if (error) throw error;
  if (!lesson) throw new Error("Not found");
  const roles = await getRoles(context);
  if (!lessonAccess(roles, lesson, context.userId).allowed) throw new Error("Forbidden");
  return lesson;
}

/** Ensures the caller is the lesson's own teacher (admins may act on any lesson). */
async function assertLessonTeacher(
  context: { supabase: any; userId: string },
  lessonId: string,
) {
  const roles = await getRoles(context);
  const isAdmin = roles.includes("admin");
  if (!isAdmin && !roles.includes("teacher")) throw new Error("Forbidden");
  const { data: lesson, error } = await context.supabase
    .from("lessons")
    .select("id, teacher_id, status")
    .eq("id", lessonId)
    .maybeSingle();
  if (error) throw error;
  if (!lesson) throw new Error("Not found");
  if (!isAdmin && lesson.teacher_id !== context.userId) throw new Error("Forbidden");
  return lesson;
}

export const getLessonDetail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data, context }) => {
    const { data: lesson, error } = await context.supabase
      .from("lessons")
      .select("id, scheduled_at, mode, status, student_id, teacher_id, feedback, vocabulary_notes, duration_min")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw error;
    if (!lesson) throw new Error("Not found");

    const roles = await getRoles(context);
    const access = lessonAccess(roles, lesson, context.userId);
    if (!access.allowed) throw new Error("Forbidden");
    const isTeacher = access.viewerIsTeacher;

    const { data: student } = await context.supabase
      .from("profiles")
      .select("id, name, minecraft_gamertag, fortnite_nickname")
      .eq("id", lesson.student_id)
      .maybeSingle();

    const { data: teacher } = lesson.teacher_id
      ? await context.supabase
          .from("profiles")
          .select("id, name, bio, zoom_link")
          .eq("id", lesson.teacher_id)
          .maybeSingle()
      : { data: null };

    return {
      lesson,
      student,
      teacher,
      viewerIsTeacher: isTeacher,
    };
  });

/**
 * Returns the last N completed lessons (with feedback/vocab) for a given student,
 * excluding the current lesson. Used by the lesson detail page ("previous notes").
 */
export const getPreviousLessonsNotes = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { studentId: string; excludeLessonId: string; limit?: number; offset?: number }) => data)
  .handler(async ({ data, context }) => {
    const roles = await getRoles(context);
    const isTeacher = roles.includes("teacher") || roles.includes("admin");
    if (!isTeacher && data.studentId !== context.userId) throw new Error("Forbidden");
    const rawLimit = Number(data.limit ?? 3);
    const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(1, Math.floor(rawLimit)), 20) : 3;
    const rawOffset = Number(data.offset ?? 0);
    const offset = Number.isFinite(rawOffset) ? Math.max(0, Math.floor(rawOffset)) : 0;
    const query = context.supabase
      .from("lessons")
      .select("id, scheduled_at, mode, feedback, vocabulary_notes")
      .eq("student_id", data.studentId)
      .eq("status", "completed")
      .neq("id", data.excludeLessonId);
    // Note: teachers may read the student's full history (incl. notes from
    // other teachers) from a lesson page they have access to.
    const { data: rows } = await query
      .order("scheduled_at", { ascending: false })
      .range(offset, offset + limit - 1);
    return rows ?? [];
  });

export const getLessonMessages = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string }) => data)
  .handler(async ({ data, context }) => {
    await assertParticipant(context, data.lessonId);
    const { data: messages } = await context.supabase
      .from("lesson_messages")
      .select("id, sender_id, content, created_at")
      .eq("lesson_id", data.lessonId)
      .order("created_at", { ascending: true });
    return messages ?? [];
  });

export const postLessonMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string; content: string }) => {
    const c = data.content.trim();
    if (!c) throw new Error("Empty");
    if (c.length > 2000) throw new Error("Too long");
    return { lessonId: data.lessonId, content: c };
  })
  .handler(async ({ data, context }) => {
    await assertParticipant(context, data.lessonId);
    const { error } = await context.supabase.from("lesson_messages").insert({
      lesson_id: data.lessonId,
      sender_id: context.userId,
      content: data.content,
    });
    if (error) throw error;
    return { ok: true };
  });

export const finalizeLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string; feedback?: string; vocabulary?: string }) => data)
  .handler(async ({ data, context }) => {
    const lesson = await assertLessonTeacher(context, data.lessonId);
    if (["student_cancelled", "teacher_cancelled", "late_cancel"].includes(lesson.status)) {
      throw new Error("Não é possível concluir uma aula cancelada.");
    }
    // service_role-only RPC — role already checked above with the user's client.
    const { error: rpcErr } = await supabaseAdmin.rpc("consume_credit_lot", { _lesson_id: data.lessonId });
    if (rpcErr) throw new Error(rpcErr.message);
    const patch: { status: "completed"; feedback?: string | null; vocabulary_notes?: string | null } = { status: "completed" };
    if (data.feedback !== undefined) patch.feedback = data.feedback || null;
    if (data.vocabulary !== undefined) patch.vocabulary_notes = data.vocabulary || null;
    const { error } = await context.supabase.from("lessons").update(patch).eq("id", data.lessonId);
    if (error) throw error;
    return { ok: true };
  });

export const teacherCancelLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string }) => data)
  .handler(async ({ data, context }) => {
    const lesson = await assertLessonTeacher(context, data.lessonId);
    if (lesson.status !== "scheduled") {
      throw new Error("Só é possível cancelar uma aula agendada.");
    }
    // Release credit and extend expiration by 30 days as compensation.
    // service_role-only RPC — role already checked above with the user's client.
    const { error: rpcErr } = await supabaseAdmin.rpc("release_credit_lot", {
      _lesson_id: data.lessonId,
      _extend_days: 30,
    });
    if (rpcErr) throw new Error(rpcErr.message);
    const { error } = await context.supabase
      .from("lessons")
      .update({ status: "teacher_cancelled", cancelled_at: new Date().toISOString(), cancelled_by: "teacher" })
      .eq("id", data.lessonId);
    if (error) throw error;
    return { ok: true };
  });

export const teacherMarkNoShow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string }) => data)
  .handler(async ({ data, context }) => {
    const lesson = await assertLessonTeacher(context, data.lessonId);
    if (["completed", "student_cancelled", "teacher_cancelled", "late_cancel"].includes(lesson.status)) {
      throw new Error("Não é possível marcar falta em uma aula concluída ou cancelada.");
    }
    // Consume the credit (student pays). service_role-only RPC — role
    // already checked above with the user's client.
    const { error: rpcErr } = await supabaseAdmin.rpc("consume_credit_lot", { _lesson_id: data.lessonId });
    if (rpcErr) throw new Error(rpcErr.message);
    const { error } = await context.supabase
      .from("lessons")
      .update({ status: "no_show", cancelled_at: new Date().toISOString(), cancelled_by: "teacher" })
      .eq("id", data.lessonId);
    if (error) throw error;
    return { ok: true };
  });

export const studentCancelLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { lessonId: string }) => data)
  .handler(async ({ data, context }) => {
    const { data: lesson } = await context.supabase
      .from("lessons")
      .select("scheduled_at, student_id, status")
      .eq("id", data.lessonId)
      .maybeSingle();
    if (!lesson) throw new Error("Not found");
    if (lesson.student_id !== context.userId) throw new Error("Forbidden");
    if (lesson.status !== "scheduled") throw new Error("Lesson is not scheduled");

    const hoursUntil = (new Date(lesson.scheduled_at).getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursUntil < 6) {
      // Late cancel — credit is consumed.
      // consume_credit_lot only grants EXECUTE to service_role (by design,
      // see 20260715093907 migration) — ownership/status/timing were already
      // validated above with the user's own client, so it's safe to use the
      // admin client here just for this privileged RPC call.
      const { data: lateUpdated, error: lateErr } = await supabaseAdmin
        .from("lessons")
        .update({ status: "late_cancel", cancelled_at: new Date().toISOString(), cancelled_by: "student" })
        .eq("id", data.lessonId)
        .eq("student_id", context.userId)
        .eq("status", "scheduled")
        .select("id");
      if (lateErr) throw new Error(lateErr.message);
      if (!lateUpdated || lateUpdated.length === 0) throw new Error("Falha ao cancelar a aula");
      const { error: rpcErr } = await supabaseAdmin.rpc("consume_credit_lot", { _lesson_id: data.lessonId });
      if (rpcErr) {
        const { error: revertErr } = await supabaseAdmin
          .from("lessons")
          .update({ status: "scheduled", cancelled_at: null, cancelled_by: null })
          .eq("id", data.lessonId)
          .eq("student_id", context.userId)
          .eq("status", "late_cancel");
        if (revertErr) console.error("Failed to revert lesson status", data.lessonId, revertErr.message);
        throw new Error(rpcErr.message);
      }
      return { ok: true, refunded: false };
    }
    // Normal cancel — credit released, no extension.
    // Same reasoning as above: release_credit_lot is service_role-only.
    const { data: normalUpdated, error: normalErr } = await supabaseAdmin
      .from("lessons")
      .update({ status: "student_cancelled", cancelled_at: new Date().toISOString(), cancelled_by: "student" })
      .eq("id", data.lessonId)
      .eq("student_id", context.userId)
      .eq("status", "scheduled")
      .select("id");
    if (normalErr) throw new Error(normalErr.message);
    if (!normalUpdated || normalUpdated.length === 0) throw new Error("Falha ao cancelar a aula");
    const { error: rpcErr } = await supabaseAdmin.rpc("release_credit_lot", { _lesson_id: data.lessonId, _extend_days: 0 });
    if (rpcErr) {
      const { error: revertErr } = await supabaseAdmin
        .from("lessons")
        .update({ status: "scheduled", cancelled_at: null, cancelled_by: null })
        .eq("id", data.lessonId)
        .eq("student_id", context.userId)
        .eq("status", "student_cancelled");
      if (revertErr) console.error("Failed to revert lesson status", data.lessonId, revertErr.message);
      throw new Error(rpcErr.message);
    }
    return { ok: true, refunded: true };
  });
