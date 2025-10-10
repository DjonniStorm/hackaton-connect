import { AnimatedThemeToggler } from "@/shared/components/ui/animated-theme-toggler";
import Image from "next/image";
import Link from "next/link";
import { AppNavigation } from "./navigation";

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
        <AppNavigation />
      </nav>
    </BaseHeader>
  ),
});

export { Header };
