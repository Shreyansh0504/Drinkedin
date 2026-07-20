"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Loader2, Save } from "lucide-react"
import Link from "next/link"

interface Profile {
  id: string
  full_name: string | null
  headline: string | null
  bio: string | null
  location: string | null
  company: string | null
  website: string | null
  favorite_drink: string | null
  favorite_venue: string | null
  avatar_url: string | null
}

export default function ProfileSettingsPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push("/auth/login")
      return
    }

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    setProfile(data)
    setIsLoading(false)
  }

  const handleChange = (field: keyof Profile, value: string) => {
    if (!profile) return
    setProfile({ ...profile, [field]: value || null })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return

    setIsSaving(true)
    setMessage(null)

    const supabase = createClient()
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        headline: profile.headline,
        bio: profile.bio,
        location: profile.location,
        company: profile.company,
        website: profile.website,
        favorite_drink: profile.favorite_drink,
        favorite_venue: profile.favorite_venue,
      })
      .eq("id", profile.id)

    if (error) {
      setMessage({ type: "error", text: "Failed to save profile. Please try again." })
    } else {
      setMessage({ type: "success", text: "Profile saved successfully!" })
      router.refresh()
    }

    setIsSaving(false)
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!profile) return null

  const completionFields = [profile.full_name, profile.headline, profile.bio, profile.location, profile.company, profile.website, profile.favorite_drink, profile.favorite_venue]
  const completion = Math.round((completionFields.filter(Boolean).length / completionFields.length) * 100)

  const displayName = profile.full_name || "Anonymous"
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href={`/profile/${profile.id}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to profile
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="eyebrow mb-3">House Rules</div><CardTitle className="font-serif text-2xl">Refresh Your Pour</CardTitle>
          <CardDescription>
            Curate your Bar Card so the right people know what you bring to the table.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4"><div className="flex justify-between text-sm"><span>Bar Card completion</span><span className="font-semibold text-primary">{completion}%</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5"><div className="h-full rounded-full bg-gradient-to-r from-[var(--wine)] to-primary transition-[width] duration-700" style={{ width: `${completion}%` }} /></div></div>
            {/* Avatar Preview */}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={profile.avatar_url || undefined} alt={displayName} />
                <AvatarFallback className="bg-primary text-xl text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{displayName}</p>
                <p className="text-sm text-muted-foreground">A new portrait service is coming soon</p>
              </div>
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="full_name">Full Name</FieldLabel>
                <Input
                  id="full_name"
                  value={profile.full_name || ""}
                  onChange={(e) => handleChange("full_name", e.target.value)}
                  placeholder="John Doe"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="headline">Headline</FieldLabel>
                <Input
                  id="headline"
                  value={profile.headline || ""}
                  onChange={(e) => handleChange("headline", e.target.value)}
                  placeholder="Senior Developer at TechCorp"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="bio">My Story</FieldLabel>
                <Textarea
                  id="bio"
                  value={profile.bio || ""}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  placeholder="Tell others about yourself..."
                  rows={4}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="location">Current Spot</FieldLabel>
                  <Input
                    id="location"
                    value={profile.location || ""}
                    onChange={(e) => handleChange("location", e.target.value)}
                    placeholder="San Francisco, CA"
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="company">Company</FieldLabel>
                  <Input
                    id="company"
                    value={profile.company || ""}
                    onChange={(e) => handleChange("company", e.target.value)}
                    placeholder="TechCorp Inc."
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="website">Website</FieldLabel>
                <Input
                  id="website"
                  type="url"
                  value={profile.website || ""}
                  onChange={(e) => handleChange("website", e.target.value)}
                  placeholder="https://yourwebsite.com"
                />
              </Field>
            </FieldGroup>

            {/* DrinkedIn Specific Fields */}
            <div className="border-t border-border pt-6">
              <h3 className="mb-4 font-serif text-xl font-semibold">Your Lounge Preferences</h3>
              <FieldGroup>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="favorite_drink">Signature Drink</FieldLabel>
                    <Input
                      id="favorite_drink"
                      value={profile.favorite_drink || ""}
                      onChange={(e) => handleChange("favorite_drink", e.target.value)}
                      placeholder="Old Fashioned"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="favorite_venue">Preferred Spot</FieldLabel>
                    <Input
                      id="favorite_venue"
                      value={profile.favorite_venue || ""}
                      onChange={(e) => handleChange("favorite_venue", e.target.value)}
                      placeholder="The Rooftop Bar"
                    />
                  </Field>
                </div>
              </FieldGroup>
            </div>

            {message && (
              <div
                className={`rounded-lg p-3 text-sm ${
                  message.type === "success"
                    ? "bg-green-500/10 text-green-500"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {message.text}
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" asChild>
                <Link href={`/profile/${profile.id}`}>Cancel</Link>
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Serve Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
