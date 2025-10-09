import { Button } from "@/shared/components/ui/button";
import Link from "next/link";

const DoItSection = () => {
  return (
    <section className="p-10 min-h-[800px] flex flex-col justify-around items-center">
      <h2 className="text-center font-bold text-5xl">
        Попробуйте сервис прямо сейчас
      </h2>
      <div className="flex flex-col justify-around items-center">
        <p className="mb-6">
          Начните отслеживать все ссылки и видеть аналитику мгновенно.
        </p>
        <Link href="/auth">
          <Button>Зарегистрироваться!</Button>
        </Link>
      </div>
    </section>
  );
};

DoItSection.displayName = "DoItSection";

export { DoItSection };
