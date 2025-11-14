import Heading from "@/components/heading";
import { PreferedTheme } from "../components/prefered-theme";

export default function PreferencePage() {
  return (
    <div className="max-w-md">
      <section>
        <Heading>Theming</Heading>
        <PreferedTheme />
      </section>
    </div>
  );
}
