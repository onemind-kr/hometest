import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Code2, Sparkles } from "lucide-react";

const navItems = [
  { label: "소개", href: "#about" },
  { label: "스킬", href: "#skills" },
  { label: "바이브 코딩", href: "#journey" },
  { label: "연락", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Code2 className="size-4" />
          </span>
          <span className="hidden sm:inline">Dev Profile</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
        >
          <Sparkles className="size-3.5" />
          연락하기
        </a>
      </div>
    </header>
  );
}
