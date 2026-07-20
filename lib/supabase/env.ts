const missingSupabaseEnvMessage =
  "DrinkedIn is not connected to Supabase. Replace the placeholder NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY values in .env.local with credentials from your Supabase project settings."

function isConfigured(url?: string, anonKey?: string) {
  return Boolean(
    url &&
      anonKey &&
      !url.includes("your-project-ref") &&
      anonKey !== "your-anon-key" &&
      url.startsWith("https://") &&
      url.endsWith(".supabase.co"),
  )
}

export function hasSupabaseEnv() {
  return isConfigured(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  )
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!isConfigured(url, anonKey)) {
    throw new Error(missingSupabaseEnvMessage)
  }

  return {
    url,
    anonKey,
  }
}

export { missingSupabaseEnvMessage }
