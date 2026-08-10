import Section from "@/components/ui/Section";
import Timeline from "./Timeline";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="~/experience $ tail -f career.log"
      title="Where I've shipped"
      sub="Production Snowflake pipelines at scale, and full-stack products with real users."
    >
      <Timeline entries={experience} />
    </Section>
  );
}
