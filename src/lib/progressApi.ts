
import { supabase } from "./supabase";

export type CloudProgress = Record<string, unknown>;

export async function loadCloudProgress(
  userId: string
): Promise<CloudProgress | null> {
  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError || authData.user?.id !== userId) {
    throw new Error("Authentication required");
  }

  const { data, error } = await supabase
    .from("user_progress")
    .select("progress")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  return data?.progress ?? null;
}

export async function saveCloudProgress(
  userId: string,
  progress: CloudProgress
) {
  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError || authData.user?.id !== userId) {
    throw new Error("Authentication required");
  }

  const { error } = await supabase
    .from("user_progress")
    .upsert(
      {
        user_id: userId,
        progress,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

  if (error) throw error;
}
