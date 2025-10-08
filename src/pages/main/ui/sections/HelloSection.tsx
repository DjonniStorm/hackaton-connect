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
    title: "Armor",
    link: "/",
    thumbnail: "/images/armor.png",
  },
  {
    title: "Joy Stick",
    link: "/",
    thumbnail: "/images/joy-stick.png",
  },
  {
    title: "Large Robot",
    link: "/",
    thumbnail: "/images/large-robot.png",
  },
  {
    title: "Logo",
    link: "/",
    thumbnail: "/images/logo.png",
  },
  {
    title: "Main With Text",
    link: "/",
    thumbnail: "/images/main-with-text.png",
  },
  {
    title: "Main",
    link: "/",
    thumbnail: "/images/main.png",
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
];

const HelloSection = () => {
  return <HeroParallax products={products} />;
};

HelloSection.displayName = "HelloSection";

export { HelloSection };
