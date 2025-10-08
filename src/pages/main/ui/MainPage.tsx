import { HelloSection } from "./sections/HelloSection";
import { ProblemSection } from "./sections/ProblemSection";

const MainPage = () => {
  return (
    <div>
      <HelloSection />
      <ProblemSection />
    </div>
  );
};

MainPage.displayName = "MainPage";

export { MainPage };
