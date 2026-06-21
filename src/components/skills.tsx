import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const skillGroups = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Tools & Vibe",
    skills: ["Cursor", "Git", "GitHub", "AI Pair Programming"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-t border-border/50 bg-muted/20 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 space-y-3 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            기술 스택
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            전통적인 개발 역량에 AI 기반 워크플로우를 더해 확장하고 있습니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.title} className="border-border/60">
              <CardHeader>
                <CardTitle className="font-mono text-base">{group.title}</CardTitle>
                <CardDescription>
                  {group.skills.length} skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
