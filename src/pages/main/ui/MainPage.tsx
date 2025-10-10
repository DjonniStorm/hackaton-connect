import { DemoSection } from "./sections/DemoSection";
import { DoItSection } from "./sections/DoItSection";
import { FeedbackSection } from "./sections/FeedbackSection";
import { HelloSection } from "./sections/HelloSection";
import { OurFeaturesSection } from "./sections/OurFeaturesSection";
import { ProblemSection } from "./sections/ProblemSection";
import { TeamSection } from "./sections/TeamSection";

const MainPage = () => {
  return (
    <div>
      <HelloSection />
      <ProblemSection />
      <OurFeaturesSection />
      <DemoSection />
      <FeedbackSection />
      <TeamSection />
      <DoItSection />
    </div>
  );
};

MainPage.displayName = "MainPage";

export { MainPage };
