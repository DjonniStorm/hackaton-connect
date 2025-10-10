import { AnimatedThemeToggler } from "@/shared/components/ui/animated-theme-toggler";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/shared/components/ui/navigation-menu";
import { ROUTES } from "@/shared/config";
import Image from "next/image";
import Link from "next/link";

const BaseHeader = ({ children }: { children?: React.ReactNode }) => (
  <header className="flex shadow-xl justify-between p-5 dark:shadow-2xl">
    <Link href="/">
      <Image src="/images/logo.png" alt={"logo"} width={60} height={60} />
    </Link>
    <div className="flex flex-row-reverse flex-1 gap-10 items-center">
      <AnimatedThemeToggler />
      {children}
    </div>
  </header>
);

const Header = Object.assign(BaseHeader, {
  Default: () => <BaseHeader />,
  App: () => (
    <BaseHeader>
      <nav>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
              <NavigationMenuContent>
                <Link href={ROUTES.auth}>Вход</Link>
                <Link href={ROUTES.dashboard}>Дашборд</Link>
                <Link href={ROUTES.profile}>Профиль</Link>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </BaseHeader>
  ),
});

export { Header };
