"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Wine, ArrowLeft, Loader2 } from "lucide-react"
import { AnimatedBackground } from "@/components/design-system/animated-background"
import { BrandMark } from "@/components/design-system/brand-mark"

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    setLoading(true)

    try {
      const supabase = createClient()
      const configuredRedirect = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL
      const emailRedirectTo = configuredRedirect?.startsWith(window.location.origin)
        ? configuredRedirect
        : `${window.location.origin}/feed`

      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo,
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            full_name: `${formData.firstName} ${formData.lastName}`,
          },
        },
      })

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      router.replace("/auth/sign-up-success")
    } catch (signUpError) {
      setError(signUpError instanceof Error ? signUpError.message : "Unable to reach the authentication service. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden">
      <AnimatedBackground />
      {/* Left Panel - Branding */}
      <div className="relative hidden border-r border-primary/15 lg:flex lg:w-1/2 flex-col justify-between p-12">
        <div>
          <Link href="/"><BrandMark /></Link>
        </div>
        <div>
          <h2 className="font-serif text-5xl font-bold text-foreground">
            Join the table
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Connect with like-minded professionals in a relaxed, after-work environment. 
            No stiff handshakes, just genuine conversations.
          </p>
          <ul className="mt-8 space-y-3 text-primary-foreground/70">
            <li className="flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground/70" />
              Discover local networking events
            </li>
            <li className="flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground/70" />
              Connect with professionals in your industry
            </li>
            <li className="flex items-center gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground/70" />
              Share and discover great venues
            </li>
          </ul>
        </div>
        <div className="text-sm text-primary-foreground/50">
          Already have 10,000+ professionals networking
        </div>
      </div>

      {/* Right Panel - Sign Up Form */}
      <div className="flex w-full flex-col justify-center px-5 py-12 lg:w-1/2 lg:px-16">
        <div className="glass-strong mx-auto w-full max-w-md rounded-3xl p-6 sm:p-9">
          <Link href="/" className="mb-8 flex items-center gap-2 text-muted-foreground hover:text-foreground lg:hidden">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight">Take a Seat at the Table</h1>
            <p className="mt-2 text-muted-foreground">
              Start networking after hours in under a minute
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-6">
            <FieldGroup>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="firstName">First name</FieldLabel>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    autoComplete="given-name"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    autoComplete="family-name"
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="email">Work email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="At least 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                />
              </Field>
            </FieldGroup>

            {error && (
              <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                    "Join DrinkedIn"
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </p>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
          <p className="mt-6 text-center text-xs text-muted-foreground/70">Connect meaningfully. Network and drink responsibly.</p>
        </div>
      </div>
    </div>
  )
}
