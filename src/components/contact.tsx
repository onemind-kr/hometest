import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Code2, Mail, MessageCircle } from "lucide-react";

const links = [
  {
    icon: Code2,
    label: "GitHub",
    href: "https://github.com",
    description: "프로젝트와 코드를 확인하세요",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:hello@example.com",
    description: "hello@example.com",
  },
  {
    icon: MessageCircle,
    label: "Blog",
    href: "#",
    description: "학습 기록과 생각을 공유합니다",
  },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-border/50 bg-muted/20 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 space-y-3 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            함께 이야기해요
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            바이브 코딩, 개발, 또는 협업에 대해 편하게 연락 주세요.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <Card
              key={link.label}
              className="group border-border/60 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardHeader className="pb-3">
                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <link.icon className="size-5" />
                </div>
                <CardTitle className="text-base">{link.label}</CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full"
                  )}
                >
                  방문하기
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <footer className="mt-16 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>
            Built with{" "}
            <span className="font-medium text-foreground">Next.js</span> &{" "}
            <span className="font-medium text-foreground">shadcn/ui</span> —
            Vibe Coding in progress ✨
          </p>
        </footer>
      </div>
    </section>
  );
}
