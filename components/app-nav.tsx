"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Wine, Home, Users, Bell, Search, LogOut, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { BrandMark } from "@/components/design-system/brand-mark"

interface AppNavProps {
  user: {
    id: string
    email: string
    user_metadata: {
      first_name?: string
      last_name?: string
      full_name?: string
      avatar_url?: string
    }
  }
  profile?: {
    full_name: string | null
    avatar_url: string | null
    headline: string | null
  } | null
  notificationCount?: number
}

export function AppNav({ user, profile, notificationCount = 0 }: AppNavProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  const displayName = profile?.full_name || user.user_metadata.full_name || user.email?.split("@")[0]
  const initials = displayName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?"

  const navItems = [
    { href: "/feed", label: "The Pour", icon: Home },
    { href: "/network", label: "My Circle", icon: Users },
    { href: "/notifications", label: "Last Call", icon: Bell, badge: notificationCount },
  ]

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="glass-strong mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-3 sm:px-5">
        {/* Logo */}
        <Link href="/feed" className="flex items-center gap-2">
          <BrandMark />
        </Link>

        {/* Search (Desktop) */}
        <div className="hidden max-w-md flex-1 px-8 lg:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Find someone at the bar..."
              aria-label="Find people, pours, or venues"
              className="premium-input h-10 w-full rounded-xl border pl-10 pr-4 text-sm outline-none"
            />
          </div>
        </div>

        {/* Nav Links */}
        <nav className="fixed inset-x-3 bottom-3 z-50 flex items-center justify-around rounded-2xl border border-primary/20 bg-[#130e14]/95 p-1.5 shadow-2xl backdrop-blur-xl sm:static sm:inset-auto sm:justify-start sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/15 text-primary shadow-[inset_0_0_18px_oklch(0.72_0.14_65/.08)]"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="hidden sm:inline">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-xs font-semibold text-accent-foreground">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </Link>
            )
          })}

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={profile?.avatar_url || undefined} alt={displayName || ""} />
                  <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="flex items-center gap-3 p-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={profile?.avatar_url || undefined} alt={displayName || ""} />
                  <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium">{displayName}</span>
                  <span className="text-xs text-muted-foreground">{profile?.headline || "DrinkedIn Member"}</span>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/profile/${user.id}`} className="flex cursor-pointer items-center gap-2">
                  <User className="h-4 w-4" />
                  View Bar Card
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex cursor-pointer items-center gap-2">
                  <Settings className="h-4 w-4" />
                  House Rules
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut} className="flex cursor-pointer items-center gap-2 text-destructive focus:text-destructive">
                <LogOut className="h-4 w-4" />
                Leave the Bar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
    </header>
  )
}
