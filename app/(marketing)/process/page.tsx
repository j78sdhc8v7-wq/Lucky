import type { Metadata } from 'next';
import SectionHeading from '@/components/SectionHeading';
import ProcessTimeline from '@/components/ProcessTimeline';
import CTABand from '@/components/CTABand';

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How Forge Studio works: Discovery, Strategy & Design, Build, Review, Launch & Grow. You watch it all happen live in your client portal.',
};

export default function ProcessPage() {
  return (
    <>
      <section className="container-x pb-10 pt-36 md:pt-44">
        <SectionHeading
          eyebrow="The process"
          title="No mystery. No disappearing acts. Five steps, and you see all of them."
          intro="Every Forge client gets a private portal — you watch your project move through each stage, review demos, and approve work without a single ‘any update?’ message."
          align="center"
        />
      </section>

      <section className="container-x pb-24 md:pb-32">
        <ProcessTimeline />
      </section>

      <CTABand
        title="Step one is a conversation."
        sub="Discovery is free. Tell us about your business and we’ll tell you exactly what we’d build."
      />
    </>
  );
}
