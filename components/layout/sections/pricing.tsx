import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

enum PopularPlan {
  NO = 0,
  YES = 1,
}

interface PlanProps {
  title: string;
  popular: PopularPlan;
  price: string;
  description: string;
  buttonText: string;
  benefitList: string[];
}

const plans: PlanProps[] = [
  {
    title: "Standart guruh",
    popular: 0,
    price: "450 000",
    description: "Haftada 3 marta 90 daqiqadan tizimli guruh darslari (namuna narx).",
    buttonText: "Sinov darsiga yozilish",
    benefitList: [
      "10-12 kishilik guruh",
      "Ertalabki, kunduzgi yoki kechki smena",
      "Haftalik yakshanba testlari",
      "O'quv materiallari bepul",
    ],
  },
  {
    title: "OTM Intensiv",
    popular: 1,
    price: "650 000",
    description: "Kirish imtihonlari va sertifikat uchun tezkor tayyorlov (namuna narx).",
    buttonText: "Joy band qilish",
    benefitList: [
      "Haftada 5 kun mashg'ulot",
      "6-8 kishilik kichik guruh",
      "Har hafta DTM formatidagi blok test",
      "Qo'shimcha individual maslahatlar",
      "Ota-onaga haftalik hisobot",
    ],
  },
  {
    title: "Individual",
    popular: 0,
    price: "1 200 000",
    description: "O'quvchining bo'sh vaqtiga mos yakka tartibdagi darslar (namuna narx).",
    buttonText: "Ustoz bilan kelishish",
    benefitList: [
      "Yakka tartibda dastur tuzish",
      "Moslashuvchan dars jadvali",
      "Maqsadli imtihonga tayyorlov",
      "Tezkor natija nazorati",
    ],
  },
];

export const PricingSection = () => {
  return (
    <section id="narxlar" className="container py-20 sm:py-28">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">Tariflar</h2>
      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">O&apos;quv tariflari</h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground pb-14">
        Birinchi sinov darsi bepul. O&apos;quvchi darajasiga qarab mos guruh tanlanadi.
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-4">
        {plans.map(({ title, popular, price, description, buttonText, benefitList }) => (
          <Card
            key={title}
            className={
              popular === PopularPlan.YES
                ? "drop-shadow-xl shadow-black/10 dark:shadow-white/10 border-[1.5px] border-primary lg:scale-[1.06]"
                : ""
            }
          >
            <CardHeader>
              <CardTitle className="pb-2">{title}</CardTitle>
              <CardDescription className="pb-4">{description}</CardDescription>
              <div>
                <span className="text-3xl font-bold">{price} so&apos;m</span>
                <span className="text-muted-foreground"> / oyiga</span>
              </div>
            </CardHeader>
            <CardContent className="flex">
              <div className="space-y-4">
                {benefitList.map((benefit) => (
                  <span key={benefit} className="flex">
                    <Check className="text-primary mr-2 shrink-0" />
                    <h3>{benefit}</h3>
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant={popular === PopularPlan.YES ? "default" : "secondary"} className="w-full">
                <Link href="#aloqa">{buttonText}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};