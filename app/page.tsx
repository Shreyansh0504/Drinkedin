import Link from "next/link"
import { ArrowRight, BriefcaseBusiness, CalendarDays, MapPin, MessageCircle, Sparkles, Star, Users, Wine } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedBackground } from "@/components/design-system/animated-background"
import { BrandMark } from "@/components/design-system/brand-mark"
import { GlassCard, SectionHeading } from "@/components/design-system/glass-card"

const features = [
  { icon: Users, title: "Your Drinking Circle", text: "Meet ambitious people beyond titles and conference rooms." },
  { icon: MapPin, title: "Venue-led discovery", text: "Turn a great local spot into the beginning of a valuable relationship." },
  { icon: MessageCircle, title: "Conversations that flow", text: "Share ideas, join discussions, and let genuine rapport lead." },
  { icon: CalendarDays, title: "Moments that matter", text: "Make after-work hours count with a network built around experience." },
]

export default function LandingPage() {
  return <div className="relative min-h-screen overflow-hidden">
    <AnimatedBackground />
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="glass-strong mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-6" aria-label="Main navigation">
        <Link href="/" aria-label="DrinkedIn home"><BrandMark /></Link>
        <div className="hidden items-center gap-7 md:flex">
          <Link href="#experience" className="text-sm text-muted-foreground transition hover:text-primary">The experience</Link>
          <Link href="#how-it-works" className="text-sm text-muted-foreground transition hover:text-primary">How it works</Link>
          <Link href="#community" className="text-sm text-muted-foreground transition hover:text-primary">Community</Link>
        </div>
        <div className="flex items-center gap-2"><Button variant="ghost" asChild><Link href="/auth/login">Sign in</Link></Button><Button className="liquid-button" asChild><Link href="/auth/sign-up">Join the table</Link></Button></div>
      </nav>
    </header>

    <main>
      <section className="relative flex min-h-[94vh] items-center px-4 pb-20 pt-32">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.08fr_.92fr]">
          <div className="relative z-10 text-center lg:text-left">
            <div className="eyebrow"><Sparkles className="h-3.5 w-3.5" /> LinkedIn after hours</div>
            <h1 className="mt-7 font-serif text-5xl font-semibold leading-[.98] tracking-[-.04em] sm:text-7xl xl:text-[5.6rem]">Professional connections, <span className="text-gradient italic">served differently.</span></h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-muted-foreground lg:mx-0">Build meaningful professional relationships through shared moments, venues, conversations, and experiences beyond the office.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"><Button size="lg" className="liquid-button h-12 px-7" asChild><Link href="/auth/sign-up">Enter the Lounge <ArrowRight /></Link></Button><Button size="lg" variant="outline" className="glass h-12 border-primary/20 px-7" asChild><Link href="#experience">Explore DrinkedIn</Link></Button></div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-left lg:justify-start">
              {[['10K+','members at the table'],['250+','favorite spots'],['4.9','community rating']].map(([n,l]) => <div key={l}><div className="font-serif text-2xl text-primary">{n}</div><div className="text-xs uppercase tracking-widest text-muted-foreground">{l}</div></div>)}
            </div>
          </div>

          <div className="relative mx-auto h-[520px] w-full max-w-[520px]" aria-label="DrinkedIn product preview">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--wine),transparent_68%)] opacity-70 blur-2xl" />
            <div className="absolute left-1/2 top-[45%] h-72 w-44 -translate-x-1/2 -translate-y-1/2 motion-safe:animate-[float_6s_ease-in-out_infinite]">
              <div className="absolute inset-x-8 top-0 h-52 rounded-b-[5rem] rounded-t-xl border border-primary/35 bg-[linear-gradient(180deg,oklch(1_0_0/.13),oklch(0.6_.17_25/.18))] shadow-[inset_10px_0_28px_oklch(1_0_0/.08),0_30px_70px_oklch(.1_.03_330/.7)] backdrop-blur-md">
                <div className="absolute inset-x-3 bottom-3 h-24 rounded-b-[4rem] bg-[linear-gradient(180deg,oklch(.54_.18_20/.7),oklch(.32_.13_15/.9))] shadow-[0_-5px_18px_oklch(.7_.16_25/.16)]" />
                {[18,42,68].map((left,i)=><span key={left} className="absolute bottom-10 h-2 w-2 rounded-full border border-primary/40 motion-safe:animate-[bubble_4s_ease-in_infinite]" style={{left:`${left}%`,animationDelay:`${i}s`}} />)}
              </div><div className="absolute left-1/2 top-52 h-32 w-px -translate-x-1/2 bg-gradient-to-b from-primary/45 to-primary/15" /><div className="absolute bottom-0 left-1/2 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            </div>
            <GlassCard className="absolute left-0 top-10 w-56 p-4 motion-safe:animate-[float_7s_1s_ease-in-out_infinite]"><div className="flex items-center gap-3"><div className="h-10 w-10 rounded-full bg-gradient-to-br from-rose-400/70 to-purple-900"/><div><p className="text-sm font-semibold">Maya joined your table</p><p className="text-xs text-muted-foreground">Product · Bengaluru</p></div></div></GlassCard>
            <GlassCard className="absolute bottom-9 right-0 w-60 p-4 motion-safe:animate-[float_8s_ease-in-out_infinite]"><div className="mb-3 flex items-center gap-2 text-xs text-primary"><MapPin className="h-3.5 w-3.5"/> The Drawing Room</div><p className="text-sm">Great ideas deserve a better setting than another video call.</p><div className="mt-3 flex gap-4 text-xs text-muted-foreground"><span>12 Cheers</span><span>4 conversations</span></div></GlassCard>
          </div>
        </div>
      </section>

      <section id="experience" className="px-4 py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="The experience" title={<>Where ambition meets <span className="text-gradient italic">atmosphere</span></>} description="A professional network designed around authentic conversation—not cold outreach." /><div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{features.map(({icon:Icon,title,text},i)=><GlassCard key={title} className="reveal p-6" style={{animationDelay:`${i*80}ms`}}><div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary"><Icon /></div><h3 className="font-serif text-xl">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></GlassCard>)}</div></div></section>

      <section id="how-it-works" className="px-4 py-28"><div className="glass mx-auto max-w-6xl rounded-[2rem] p-8 sm:p-14"><SectionHeading eyebrow="How it flows" title="Three steps. One better circle." /><div className="mt-14 grid gap-10 md:grid-cols-3">{[['01','Build your Bar Card','Show what you bring to the table, your story, and your favorite spots.'],['02','Raise a Glass','Discover people whose expertise, interests, and energy align with yours.'],['03','Make it real','Turn an online introduction into a conversation worth remembering.']].map(([n,t,d])=><div key={n} className="reveal relative"><span className="font-serif text-6xl text-primary/20">{n}</span><h3 className="mt-3 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p></div>)}</div></div></section>

      <section id="community" className="px-4 py-28"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="From the community" title="Good company changes everything." /><div className="mt-14 grid gap-5 md:grid-cols-3">{[['Found my co-founder over one very good Old Fashioned. The conversation never felt like networking.','Sarah Chen','Founder, Northstar'],['DrinkedIn replaces awkward events with genuine context. My strongest client relationship started here.','Marcus Johnson','Product Director'],['It feels curated, warm, and human—the exact opposite of another professional inbox.','Emily Rodriguez','Design Lead']].map(([q,n,r])=><GlassCard key={n} className="reveal p-7"><div className="flex gap-1 text-primary">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-4 w-4 fill-current"/>)}</div><blockquote className="mt-6 font-serif text-xl leading-8">“{q}”</blockquote><div className="mt-6 border-t border-white/10 pt-5"><p className="font-semibold">{n}</p><p className="text-sm text-muted-foreground">{r}</p></div></GlassCard>)}</div></div></section>

      <section className="px-4 py-24"><div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-primary/25 bg-[linear-gradient(120deg,var(--wine),var(--plum))] p-10 text-center shadow-[0_30px_100px_oklch(.35_.15_20/.32)] sm:p-20"><div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,oklch(1_0_0/.12),transparent_32%)]"/><BriefcaseBusiness className="relative mx-auto mb-5 text-primary"/><h2 className="relative font-serif text-4xl sm:text-6xl">Your next great connection<br/>may be one toast away.</h2><p className="relative mx-auto mt-5 max-w-xl text-white/65">Take a seat at the table where professional relationships are served with more humanity.</p><Button size="lg" className="liquid-button relative mt-8 h-12" asChild><Link href="/auth/sign-up">Join DrinkedIn <ArrowRight/></Link></Button></div></section>
    </main>

    <footer className="border-t border-white/10 px-4 py-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row"><BrandMark/><p className="text-xs text-muted-foreground">Connect meaningfully. Network responsibly.</p><div className="flex gap-5 text-sm text-muted-foreground"><Link href="#">Privacy</Link><Link href="#">Terms</Link><Link href="#">Contact</Link></div></div></footer>
  </div>
}
