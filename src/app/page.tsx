import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ModeToggle } from "@/components/mode-toggle"
import { Bike, Building2, Users, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import CheckUserRoleRed from "@/components/check-user.role-red"

const features = [
  {
    icon: Users,
    title: "For Employees",
    description: "Easy bike request management",
    items: [
      "Submit bike requests instantly",
      "Track approval status",
      "View approved requests",
      "Contact sellers directly",
    ],
  },
  {
    icon: Building2,
    title: "For Companies",
    description: "Complete management tools",
    items: [
      "Manage all bike requests",
      "Generate invitation codes",
      "Team member oversight",
      "Analytics and reporting",
    ],
  },
  {
    icon: Bike,
    title: "Platform Benefits",
    description: "Why choose BikeRequest",
    items: [
      "Streamlined approval process",
      "Real-time notifications",
      "Secure and reliable",
      "Mobile-friendly design",
    ],
  },
]

const steps = [
  { step: "01", title: "Sign Up", desc: "Create your account as an employee or company admin." },
  { step: "02", title: "Set Up", desc: "Companies create profiles and generate invitation codes." },
  { step: "03", title: "Start Requesting", desc: "Submit bike requests and manage approvals seamlessly." },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <div className="rounded-md bg-primary p-1.5">
              <Bike className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight">BikeRequest</span>
          </div>

          <div className="flex items-center space-x-3">
            <ModeToggle />
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Get Started</Button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <CheckUserRoleRed />
              <UserButton signInUrl="/seller" />
            </SignedIn>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b px-4 py-24 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Manage Bike Requests, Made Simple.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Connect employees with bike sellers through a streamlined request platform.
          </p>

          <SignedOut>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <SignUpButton mode="modal">
                <Button size="lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </SignUpButton>
              <SignInButton mode="modal">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/buyer">
                <Button size="lg">
                  View My Requests
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/seller">
                <Button size="lg" variant="outline">
                  Manage Company
                </Button>
              </Link>
            </div>
          </SignedIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Everything You Need</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Tools for both employees and companies to manage bike requests efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description, items }) => (
              <Card key={title}>
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="mr-2 h-4 w-4 flex-shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
            <p className="mt-3 text-muted-foreground">Get started in three simple steps.</p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="mb-3 text-sm font-semibold text-primary">{item.step}</div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 md:px-6">
        <Card className="mx-auto max-w-3xl">
          <CardContent className="py-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Ready to Get Started?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Join companies already using BikeRequest for sustainable transportation.
            </p>

            <SignedOut>
              <SignUpButton mode="modal">
                <Button size="lg" className="mt-8">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <Link href="/seller">
                <Button size="lg" className="mt-8">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </SignedIn>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-10 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center space-x-2">
            <div className="rounded-md bg-primary/10 p-1">
              <Bike className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">BikeRequest</span>
          </div>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} BikeRequest. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
