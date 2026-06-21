import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowDown, Code2, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden hero-glow grid-pattern">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 py-24 md:flex-row md:py-32">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <Sparkles className="size-3" />
            바이브 코딩 학습 중
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            코드에 <span className="gradient-text">감성</span>을 더하다
          </h1>

          <p className="max-w-lg text-lg text-muted-foreground md:text-xl">
            프로그램 개발자로서 논리와 창의성을 함께 다루며, AI와 함께하는{" "}
            <strong className="font-medium text-foreground">바이브 코딩</strong>
            으로 더 빠르고 즐겁게 만들어가고 있습니다.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a href="#journey" className={cn(buttonVariants({ size: "lg" }))}>
              학습 여정 보기
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "gap-2"
              )}
            >
              <Code2 className="size-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="relative shrink-0">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/30 via-[oklch(0.62_0.18_310_/_0.2)] to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border/60 shadow-2xl shadow-primary/10">
            <Image
              src="/images/profile-hero.png"
              alt="개발자 프로필 일러스트"
              width={420}
              height={420}
              className="aspect-square object-cover"
              priority
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center pb-8">
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="아래로 스크롤"
        >
          <span className="text-xs">더 알아보기</span>
          <ArrowDown className="size-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
