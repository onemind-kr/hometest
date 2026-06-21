import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Brain, Coffee, Terminal } from "lucide-react";

const highlights = [
  {
    icon: Terminal,
    title: "프로그램 개발",
    description:
      "웹과 애플리케이션을 설계하고 구현하며, 깔끔한 코드와 사용자 경험을 동시에 추구합니다.",
  },
  {
    icon: Brain,
    title: "바이브 코딩",
    description:
      "AI 도구와 자연어로 아이디어를 빠르게 프로토타입하고, 반복하며 배우는 새로운 개발 방식을 익히고 있습니다.",
  },
  {
    icon: Coffee,
    title: "지속적 성장",
    description:
      "매일 조금씩 배우고 실험하며, 실패도 학습의 일부로 받아들이는 개발자입니다.",
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-border/50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 space-y-3 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            About
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            안녕하세요, 개발자입니다
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            기술적 깊이와 창의적 표현 사이의 균형을 찾고 있습니다. 코드는
            도구이고, 바이브는 방향입니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card
              key={item.title}
              className="border-border/60 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30"
            >
              <CardHeader>
                <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
