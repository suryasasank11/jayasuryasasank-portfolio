import Section from "@/components/ui/Section";
import Timeline from "./Timeline";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="~/education $ cat degrees.log"
      title="Education"
      sub="The academic track record behind the work — two CS degrees across two continents, 3.90 graduate GPA."
    >
      <Timeline entries={education} />
    </Section>
  );
}
