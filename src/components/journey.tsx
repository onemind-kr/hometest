import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Lightbulb, Rocket, Wand2 } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    phase: "01",
    title: "아이디어를 말로 표현",
    description:
      "머릿속 구상을 자연어로 풀어내고, AI와 대화하며 방향을 구체화합니다.",
    status: "진행 중",
  },
  {
    icon: Wand2,
    phase: "02",
    title: "바이브로 빠르게 구현",
    description:
      "Cursor와 AI 에이전트를 활용해 UI, 로직, 스타일을 빠르게 프로토타입합니다.",
    status: "학습 중",
  },
  {
    icon: Rocket,
    phase: "03",
    title: "다듬고 배포하기",
    description:
      "생성된 코드를 이해하고 개선하며, 나만의 스타일로 완성도를 높입니다.",
    status: "목표",
  },
];

export function Journey() {
  return (
    <section id="journey" className="border-t border-border/50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 space-y-3 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Vibe Coding
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            바이브 코딩 학습 여정
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            &ldquo;느낌(Vibe)대로 코딩한다&rdquo; — AI와 협업하며 아이디어에서
            결과물까지 가는 새로운 개발 흐름을 익히고 있습니다.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <Card
              key={step.phase}
              className="overflow-hidden border-border/60 transition-colors hover:border-primary/30"
            >
              <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-6" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">
                      {step.phase}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {step.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {step.description}
                  </CardDescription>
                </div>
              </CardHeader>
              {index < steps.length - 1 && (
                <CardContent className="pt-0">
                  <Separator className="opacity-50" />
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
