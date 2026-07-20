import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wine, Mail, ArrowRight } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-8 w-8 text-primary" />
          </div>
        </div>
        
        <h1 className="font-serif text-3xl font-bold tracking-tight">Check your email</h1>
        <p className="mt-4 text-muted-foreground">
          We&apos;ve sent you a confirmation link. Click the link in your email to activate your account 
          and start networking.
        </p>

        <div className="mt-8 rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold">What&apos;s next?</h3>
          <ol className="mt-4 space-y-3 text-left text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">1</span>
              <span>Open the email from DrinkedIn</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">2</span>
              <span>Click the confirmation link</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">3</span>
              <span>Complete your profile and start connecting</span>
            </li>
          </ol>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Didn&apos;t receive an email? Check your spam folder or{" "}
          <Link href="/auth/sign-up" className="text-primary hover:underline">
            try again
          </Link>
        </p>

        <div className="mt-8">
          <Button variant="outline" asChild>
            <Link href="/">
              Return to Home
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Wine className="h-4 w-4" />
          <span>DrinkedIn</span>
        </div>
      </div>
    </div>
  )
}
