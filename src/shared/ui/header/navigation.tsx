"use client";

import Image from "next/image";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/shared/components/ui/navigation-menu";

const AppNavigation = () => {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {/* Вход */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
            Вход
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="flex flex-col md:flex-row gap-4 p-4">
              <div className="w-32 h-32 relative">
                <Image
                  src="/images/super-girl.png"
                  alt="Вход"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <NavigationMenuLink asChild>
                  <Link href="/auth" className="text-lg font-semibold">
                    Вход
                  </Link>
                </NavigationMenuLink>
                <p className="text-sm text-gray-600 mt-1">
                  Зайдите в свой аккаунт, чтобы продолжить
                </p>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Дашборд */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
            Дашборд
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="flex flex-col md:flex-row gap-4 p-4">
              <div className="w-32 h-32 relative">
                <Image
                  src="/images/cover1.png"
                  alt="Дашборд"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <NavigationMenuLink asChild>
                  <Link href="/dashboard" className="text-lg font-semibold">
                    Дашборд
                  </Link>
                </NavigationMenuLink>
                <p className="text-sm text-gray-600 mt-1">
                  Просматривайте ключевую статистику и отчеты
                </p>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Профиль */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navigationMenuTriggerStyle()}>
            Профиль
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="flex flex-col md:flex-row gap-4 p-4">
              <div className="w-32 h-32 relative">
                <Image
                  src="/images/cover11.png"
                  alt="Профиль"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <NavigationMenuLink asChild>
                  <Link href="/profile" className="text-lg font-semibold">
                    Профиль
                  </Link>
                </NavigationMenuLink>
                <p className="text-sm text-gray-600 mt-1">
                  Настройте свой профиль и персональные данные
                </p>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

AppNavigation.displayName = "AppNavigation";

export { AppNavigation };
