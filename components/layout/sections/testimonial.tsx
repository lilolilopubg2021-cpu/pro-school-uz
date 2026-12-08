"use client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";

interface ReviewProps {
  initials: string;
  name: string;
  userName: string;
  comment: string;
}

const reviewList: ReviewProps[] = [
  {
    initials: "DR",
    name: "Dilnoza Rahimova",
    userName: "7-sinf o'quvchisining onasi",
    comment: "O'g'lim matematikadan qiynalardi. 3 oyda baholari yaxshilandi va uyga vazifani o'zi bajaradigan bo'ldi.",
  },
  {
    initials: "SA",
    name: "Sardor Alimov",
    userName: "Abituriyent (Matematika)",
    comment: "Kechki smenada darsga qatnadim. Har yakshanba test topshirish xatolarimni tez topishga yordam berdi.",
  },
  {
    initials: "MK",
    name: "Madina Karimova",
    userName: "Ingliz tili o'quvchisi",
    comment: "Guruhda odam kamligi uchun darsda ko'p gapirishga imkon bo'ladi. Birinchi darsning o'zida darajamni aniqlab berishdi.",
  },
  {
    initials: "JT",
    name: "Javohir Tursunov",
    userName: "Ota-ona (Olmazor)",
    comment: "Mental arifmetika kursiga qizimni berdim, hisoblash tezligi sezilarli oshdi. Ustozlar e'tiborli.",
  },
];

export const TestimonialSection = () => {
  return (
    <section id="fikrlar" className="container py-20 sm:py-28">
      <div className="text-center mb-8">
        <h2 className="text-lg text-primary text-center mb-2 tracking-wider">Fikrlar</h2>
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
          Ota-onalar va o&apos;quvchilar fikri (namuna)
        </h2>
      </div>

      <Carousel opts={{ align: "start" }} className="relative w-[80%] sm:w-[90%] lg:max-w-screen-xl mx-auto">
        <CarouselContent>
          {reviewList.map((review) => (
            <CarouselItem key={review.name} className="md:basis-1/2 lg:basis-1/3">
              <Card className="bg-muted/50 dark:bg-card h-full">
                <CardContent className="pt-6 pb-0">
                  <div className="flex gap-1 pb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="size-4 fill-primary text-primary" />
                    ))}
                  </div>
                  &ldquo;{review.comment}&rdquo;
                </CardContent>
                <CardHeader>
                  <div className="flex flex-row items-center gap-4">
                    <Avatar>
                      <AvatarFallback>{review.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <CardTitle className="text-lg">{review.name}</CardTitle>
                      <CardDescription>{review.userName}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
};