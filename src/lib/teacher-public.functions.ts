import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

/**
 * Public-facing teacher profile. Does not require sign-in and deliberately
 * excludes zoom_link and any other sensitive field.
 */
export const getTeacherPublicProfile = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string }) => {
    if (!data || typeof data.id !== "string" || !data.id) throw new Error("Invalid id");
    return data;
  })
  .handler(async ({ data }) => {
    // Only expose profiles of users that actually hold a teacher/admin role.
    const { data: role, error: roleErr } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", data.id)
      .in("role", ["teacher", "admin"])
      .limit(1)
      .maybeSingle();
    if (roleErr) throw roleErr;
    if (!role) throw new Error("Not found");

    const { data: profile, error } = await supabaseAdmin
      .from("profiles")
      .select(
        "id, name, bio, english_level, games, minecraft_gamertag, fortnite_nickname, preferred_game",
      )
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw error;
    if (!profile) throw new Error("Not found");
    return profile;
  });
