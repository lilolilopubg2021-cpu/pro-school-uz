import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export const CommunitySection = () => {
  return (
    <section id="kanal" className="py-12">
      <hr className="border-secondary" />
      <div className="container py-16 sm:py-20">
        <div className="lg:w-[60%] mx-auto">
          <Card className="bg-background border-none shadow-none text-center flex flex-col items-center justify-center">
            <CardHeader>
              <CardTitle className="text-3xl md:text-5xl font-bold flex flex-col items-center">
                <GraduationCap className="w-14 h-14 text-primary mb-4" />
                <div>
                  Bepul testlar va yangiliklar
                  <span className="text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text">
                    Telegram kanalimizda
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="lg:w-[80%] text-xl text-muted-foreground">
              Yangi guruhlar ochilishi, ochiq darslar va abituriyentlar uchun foydali qo&apos;llanmalarni kanalimizda berib boramiz.
            </CardContent>
            <CardFooter>
              <Button asChild>
                <a href="https://t.me/imlo_talim" target="_blank" rel="noreferrer">
                  Kanalga o&apos;tish
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      <hr className="border-secondary" />
    </section>
  );
};