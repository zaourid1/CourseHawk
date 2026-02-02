import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  GraduationCap, 
  Calendar, 
  MessageCircle, 
  CheckCircle,
  ArrowRight,
  BookOpen,
  Target,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Track Requirements",
    description: "See your degree progress at a glance with categorized requirements and credit tracking.",
  },
  {
    icon: Calendar,
    title: "Plan Semesters",
    description: "Build and compare multiple term plans to find the perfect course schedule.",
  },
  {
    icon: MessageCircle,
    title: "AI Advisor",
    description: "Get instant answers to advising questions powered by your degree data.",
  },
  {
    icon: CheckCircle,
    title: "Prerequisite Checking",
    description: "Automatically validate course eligibility and avoid registration blocks.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">CourseWise</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="/api/login">
                <Button variant="ghost" data-testid="button-login">
                  Log In
                </Button>
              </a>
              <a href="/api/login">
                <Button data-testid="button-get-started">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  <Sparkles className="h-4 w-4" />
                  AI-Powered Academic Planning
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  Plan Your
                  <span className="text-primary block">Academic Journey</span>
                  With Confidence
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg">
                  CourseWise helps you navigate course selection with smart recommendations, 
                  prerequisite validation, and personalized semester planning. Graduate on time 
                  and avoid common registration mistakes.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="/api/login">
                    <Button size="lg" className="gap-2" data-testid="button-hero-get-started">
                      <GraduationCap className="h-5 w-5" />
                      Start Planning
                    </Button>
                  </a>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                    Free to use
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-chart-2" />
                    No credit card required
                  </div>
                </div>
              </div>

              <div className="relative lg:pl-8">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-card to-muted/50 border border-card-border p-1">
                  <div className="rounded-xl bg-card p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">Your Progress</h3>
                      <span className="text-sm text-muted-foreground">Fall 2026</span>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Core Requirements</span>
                          <span className="text-primary font-medium">24/36 credits</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div className="h-full w-[67%] bg-primary rounded-full" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Electives</span>
                          <span className="text-chart-2 font-medium">12/18 credits</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div className="h-full w-[67%] bg-chart-2 rounded-full" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>General Education</span>
                          <span className="text-chart-3 font-medium">18/24 credits</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div className="h-full w-[75%] bg-chart-3 rounded-full" />
                        </div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-bold">54/78</p>
                          <p className="text-sm text-muted-foreground">Total Credits</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-chart-2">69%</p>
                          <p className="text-sm text-muted-foreground">Complete</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -z-10 top-8 right-8 h-full w-full rounded-2xl bg-gradient-to-br from-primary/20 to-chart-3/20 blur-xl" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful tools designed to help you make informed decisions about your academic path.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="hover-elevate">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
              Ready to Plan Your Path?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of students who are taking control of their academic journey.
            </p>
            <a href="/api/login">
              <Button size="lg" className="gap-2" data-testid="button-cta-get-started">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-medium">CourseWise</span>
            </div>
            <p className="text-sm text-muted-foreground">
              For academic planning purposes only. Not official university advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
