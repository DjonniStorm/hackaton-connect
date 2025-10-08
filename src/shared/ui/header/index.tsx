import { AnimatedThemeToggler } from "@/shared/components/ui/animated-theme-toggler";

const BaseHeader = ({ children }: { children?: React.ReactNode }) => (
  <header className="flex shadow-xl flex-row-reverse p-5 dark:shadow-2xl">
    <AnimatedThemeToggler />
    {children}
  </header>
);

const Header = Object.assign(BaseHeader, {
  Default: () => <BaseHeader />,
  App: () => (
    <BaseHeader>
      <span className="ml-3 text-sm text-gray-500 dark:text-gray-300">
        авторизован
      </span>
    </BaseHeader>
  ),
});

export { Header };
