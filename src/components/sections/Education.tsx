import Section from "@/components/ui/Section";
import Timeline from "./Timeline";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="~/education $ cat degrees.log"
      title="Education"
      sub="A foundation built across two continents — and a 3.875 GPA deep into graduate research."
    >
      <Timeline entries={education} />
    </Section>
  );
}
