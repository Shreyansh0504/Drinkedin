"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Wine, ArrowLeft, Loader2 } from "lucide-react"
import { AnimatedBackground } from "@/components/design-system/animated-background"
import { BrandMark } from "@/components/design-system/brand-mark"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithPassword({ email, password })

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      router.replace("/feed")
      router.refresh()
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Unable to reach the authentication service. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden">
      <AnimatedBackground />
      {/* Left Panel - Branding */}
      <div className="relative hidden overflow-hidden border-r border-primary/15 lg:flex lg:w-1/2 flex-col justify-between p-12">
        <div>
          <Link href="/"><BrandMark /></Link>
        </div>
        <div>
          <div className="eyebrow mb-6">Your table is waiting</div><blockquote className="max-w-lg font-serif text-4xl leading-tight text-foreground">
            &quot;The best business conversations happen when you&apos;re both holding a glass of something good.&quot;
          </blockquote>
          <p className="mt-4 text-primary-foreground/70">
            - A DrinkedIn member
          </p>
        </div>
        <div className="text-sm text-primary-foreground/50">
          Where professionals connect after hours
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex w-full flex-col justify-center px-5 py-12 lg:w-1/2 lg:px-16">
        <div className="glass-strong mx-auto w-full max-w-md rounded-3xl p-6 sm:p-9">
          <Link href="/" className="mb-8 flex items-center gap-2 text-muted-foreground hover:text-foreground lg:hidden">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight">Welcome Back to the Lounge</h1>
            <p className="mt-2 text-muted-foreground">
              Sign in to continue networking after hours
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </Field>

              <Field>
                <div className="flex items-center justify-between">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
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
                  Signing in...
                </>
              ) : (
                  "Enter the Lounge"
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/auth/sign-up" className="font-medium text-primary hover:underline">
              Create one
            </Link>
          </p>
          <p className="mt-6 text-center text-xs text-muted-foreground/70">Connect meaningfully. Network and drink responsibly.</p>
        </div>
      </div>
    </div>
  )
}
