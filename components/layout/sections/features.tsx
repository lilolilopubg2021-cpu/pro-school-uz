import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface FeaturesProps {
  icon: string;
  title: string;
  description: string;
}

const featureList: FeaturesProps[] = [
  {
    icon: "CircleCheck",
    title: "Bepul daraja testi",
    description: "Markazga kelganingizda o'quvchining hozirgi bilimi 20 daqiqada tekshiriladi.",
  },
  {
    icon: "BookOpen",
    title: "Tayyor o'quv qo'llanmalar",
    description: "Har bir fan uchun bosma materiallar va uyga vazifa daftarlari beriladi.",
  },
  {
    icon: "Target",
    title: "OTM va maktabga tayyorlov",
    description: "Prezident maktablari, litseylar va OTM imtihonlari uchun alohida dasturlar.",
  },
  {
    icon: "MessageCircle",
    title: "Ota-onalar bilan aloqa",
    description: "Davomat va imtihon ballari Telegram orqali ota-onaga yuborib boriladi.",
  },
  {
    icon: "Calendar",
    title: "Qo'shimcha darslar",
    description: "Mavzuga qiynalgan o'quvchilar uchun haftaning bo'sh kunlarida bepul qo'llab-quvvatlash.",
  },
  {
    icon: "ShieldCheck",
    title: "Tinch va xavfsiz muhit",
    description: "Olmazor tumanidagi yorug' va jihozlangan xonalarda dars o'tiladi.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="tizim" className="container py-20 sm:py-28">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">O&apos;quv tizimi</h2>
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        Har bir o&apos;quvchi bilan tizimli ish
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        Natija tasodif emas, to&apos;g&apos;ri yo&apos;lga qo&apos;yilgan nazorat va amaliyot samarasidir.
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureList.map(({ icon, title, description }) => (
          <div key={title}>
            <Card className="h-full bg-background border-0 shadow-none">
              <CardHeader className="flex justify-center items-center">
                <div className="bg-primary/20 p-2 rounded-full ring-8 ring-primary/10 mb-4">
                  <Icon name={icon as keyof typeof icons} size={24} color="hsl(var(--primary))" className="text-primary" />
                </div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-center">{description}</CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};