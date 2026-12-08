"use client";
import { Icon } from "@/components/ui/icon";
import { Marquee } from "@devnomic/marquee";
import "@devnomic/marquee/dist/index.css";
import { icons } from "lucide-react";

interface SubjectProps {
  icon: string;
  name: string;
}

const subjects: SubjectProps[] = [
  { icon: "Calculator", name: "Matematika" },
  { icon: "Languages", name: "Ingliz tili" },
  { icon: "Atom", name: "Fizika" },
  { icon: "BookOpen", name: "Ona tili" },
  { icon: "FlaskConical", name: "Kimyo" },
  { icon: "Dna", name: "Biologiya" },
  { icon: "Landmark", name: "Tarix" },
  { icon: "MessageSquare", name: "Rus tili" },
  { icon: "Brain", name: "Mental arifmetika" },
];

export const SponsorsSection = () => {
  return (
    <section id="fanlar" className="max-w-[75%] mx-auto pb-20 sm:pb-28">
      <h2 className="text-lg md:text-xl text-center mb-6 text-muted-foreground">
        Markazimizdagi 9 ta asosiy yo&apos;nalish
      </h2>
      <div className="mx-auto">
        <Marquee className="gap-[3rem]" fade innerClassName="gap-[3rem]" pauseOnHover>
          {subjects.map(({ icon, name }) => (
            <div key={name} className="flex items-center text-xl md:text-2xl font-medium">
              <Icon
                name={icon as keyof typeof icons}
                size={28}
                color="hsl(var(--primary))"
                className="mr-2"
              />
              {name}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};