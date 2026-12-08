import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Image from "next/image";

interface TeamProps {
  imageUrl: string;
  firstName: string;
  lastName: string;
  positions: string[];
}

export const TeamSection = () => {
  const teamList: TeamProps[] = [
    {
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
      firstName: "Azizbek",
      lastName: "Qodirov",
      positions: ["Matematika ustozi", "6 yillik tajriba"],
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
      firstName: "Nilufar",
      lastName: "Saidova",
      positions: ["Ingliz tili (IELTS 8.0)", "5 yillik tajriba"],
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      firstName: "Jasur",
      lastName: "Murodov",
      positions: ["Fizika va OTM tayyorlov", "7 yillik tajriba"],
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
      firstName: "Sevara",
      lastName: "Umarova",
      positions: ["Ona tili va Kimyo", "Milliy sertifikat"],
    },
  ];

  return (
    <section id="jamoa" className="container lg:w-[75%] py-20 sm:py-28">
      <div className="text-center mb-8">
        <h2 className="text-lg text-primary text-center mb-2 tracking-wider">Ustozlar</h2>
        <h2 className="text-3xl md:text-4xl text-center font-bold">
          Markaz o&apos;qituvchilari (namuna)
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamList.map(({ imageUrl, firstName, lastName, positions }) => (
          <Card key={firstName} className="bg-muted/60 dark:bg-card flex flex-col h-full overflow-hidden group/hoverimg">
            <CardHeader className="p-0 gap-0">
              <div className="h-full overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={`${firstName} ${lastName}`}
                  width={300}
                  height={300}
                  className="w-full aspect-square object-cover saturate-0 transition-all duration-200 ease-linear size-full group-hover/hoverimg:saturate-100 group-hover/hoverimg:scale-[1.03]"
                />
              </div>
              <CardTitle className="py-6 pb-4 px-6">
                {firstName}
                <span className="text-primary ml-2">{lastName}</span>
              </CardTitle>
            </CardHeader>
            {positions.map((position, index) => (
              <CardContent key={index} className={`pb-0 text-muted-foreground ${index === positions.length - 1 ? "pb-6" : ""}`}>
                {position}
              </CardContent>
            ))}
            <CardFooter className="mt-auto" />
          </Card>
        ))}
      </div>
    </section>
  );
};