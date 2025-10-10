"use client";
import Image from "next/image";
import { useState } from "react";

const images = [
  {
    img: "/images/super-girl.png",
    alt: "super girl image",
  },
  {
    img: "/images/witcher.png",
    alt: "witcher image",
  },
  {
    img: "/images/splash.png",
    alt: "splash image",
  },
];

export const AuthLogo = () => {
  const [imageNum, setImageNum] = useState(0);
  return (
    <Image
      className={`absolute z-[1] sm:top-1 md:top-[16%] select-none`}
      src={images[imageNum].img}
      alt={images[imageNum].alt}
      width={220}
      height={220}
      onClick={() => {
        setImageNum((prev) => (prev + 1) % images.length);
      }}
    />
  );
};
