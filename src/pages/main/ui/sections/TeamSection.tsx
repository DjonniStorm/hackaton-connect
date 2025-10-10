import { Cover } from "@/shared/components/ui/cover";

const TeamSection = () => {
  return (
    <section className="p-10 min-h-[800px] flex flex-col justify-around items-center">
      <h2 className="text-center font-bold text-5xl">Команда</h2>
      <Cover className="text-5xl md:text-9xl select-none">undefined</Cover>
    </section>
  );
};

TeamSection.displayName = "TeamSection";

export { TeamSection };
