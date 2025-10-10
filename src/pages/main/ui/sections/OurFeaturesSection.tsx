import {
  CardContainer,
  CardBody,
  CardItem,
} from "@/shared/components/ui/3d-card";
import Image from "next/image";

const features = [
  {
    id: 1,
    title: "Мультиплатформенная аналитика",
    description:
      "Собирайте данные по всем ссылкам в одном месте, независимо от платформы.",
    imgSrc: "/images/arcade-robot.png",
  },
  {
    id: 2,
    title: "Реальное время",
    description: "Обновление статистики мгновенно, без задержек.",
    imgSrc: "/images/cover6.png",
  },
  {
    id: 3,
    title: "Простая интеграция",
    description: "Вставьте ссылку — и всё готово, никаких сложных настроек.",
    imgSrc: "/images/cover10.png",
  },
];

const OurFeaturesSection = () => {
  return (
    <section className="p-10 min-h-[800px]">
      <h2 className="text-center font-bold text-5xl">Преимущества</h2>
      <div className="w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-40">
        {features.map((elem) => (
          <FeatureCard key={elem.id} {...elem} />
        ))}
      </div>
    </section>
  );
};

OurFeaturesSection.displayName = "OurFeaturesSection";

export { OurFeaturesSection };

const FeatureCard = ({
  title,
  imgSrc,
  description,
}: {
  title: string;
  imgSrc: string;
  description: string;
}) => {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white"
        >
          {title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
        >
          {description}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <Image
            src={imgSrc}
            height="1000"
            width="1000"
            className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
            alt="thumbnail"
          />
        </CardItem>
        <div className="flex justify-between items-center mt-20">
          <CardItem
            translateZ={20}
            as="a"
            href="https://twitter.com/mannupaaji"
            target="__blank"
            className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
          >
            Try now →
          </CardItem>
          <CardItem
            translateZ={20}
            as="button"
            className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
          >
            Sign up
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
};
