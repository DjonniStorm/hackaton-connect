import { HeroParallax } from "@/shared/components/ui/hero-parallax";

const products = [
  {
    title: "All Stats",
    link: "/",
    thumbnail: "/images/all-stats.png",
  },
  {
    title: "Arcade Robot",
    link: "/",
    thumbnail: "/images/arcade-robot.png",
  },
  {
    title: "Large Robot",
    link: "/",
    thumbnail: "/images/large-robot.png",
  },
  {
    title: "Master Robot",
    link: "/",
    thumbnail: "/images/master-robot.png",
  },
  {
    title: "Robot With Sword",
    link: "/",
    thumbnail: "/images/robot-with-sword.png",
  },
  {
    title: "Robot",
    link: "/",
    thumbnail: "/images/robot.png",
  },
  {
    title: "Splash",
    link: "/",
    thumbnail: "/images/splash.png",
  },
  {
    title: "Super Girl",
    link: "/",
    thumbnail: "/images/super-girl.png",
  },
  {
    title: "Witcher",
    link: "/",
    thumbnail: "/images/witcher.png",
  },
  {
    title: "Cover1",
    link: "/",
    thumbnail: "/images/cover1.png",
  },
  {
    title: "Cover2",
    link: "/",
    thumbnail: "/images/cover2.png",
  },
  {
    title: "Cover3",
    link: "/",
    thumbnail: "/images/cover3.png",
  },
  {
    title: "Cover4",
    link: "/",
    thumbnail: "/images/cover4.png",
  },
  {
    title: "Cover5",
    link: "/",
    thumbnail: "/images/cover5.png",
  },
  {
    title: "Cover6",
    link: "/",
    thumbnail: "/images/cover6.png",
  },
  {
    title: "Cover7",
    link: "/",
    thumbnail: "/images/cover7.png",
  },
  {
    title: "Cover8",
    link: "/",
    thumbnail: "/images/cover8.png",
  },
  {
    title: "Cover9",
    link: "/",
    thumbnail: "/images/cover9.png",
  },
  {
    title: "Cover10",
    link: "/",
    thumbnail: "/images/cover10.png",
  },
  {
    title: "Cover11",
    link: "/",
    thumbnail: "/images/cover11.png",
  },
  {
    title: "Cover12",
    link: "/",
    thumbnail: "/images/cover12.png",
  },
  {
    title: "Cover13",
    link: "/",
    thumbnail: "/images/cover13.png",
  },
  {
    title: "Cover14",
    link: "/",
    thumbnail: "/images/cover14.png",
  },
  {
    title: "Cover15",
    link: "/",
    thumbnail: "/images/cover15.png",
  },
];

const HelloSection = () => {
  return <HeroParallax products={products} />;
};

HelloSection.displayName = "HelloSection";

export { HelloSection };
