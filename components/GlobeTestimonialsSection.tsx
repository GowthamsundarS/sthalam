import AnimatedContent from "@/components/AnimatedContent";
import VerticalMarqueeDemo from "@/components/ui/marquee-03";

export function GlobeTestimonialsSection() {
  return (
    <section id="testimonials" className="marquee-testimonials" aria-label="Client testimonials">
      <AnimatedContent distance={70} duration={0.8} ease="power3.out" stagger={0.08} threshold={0.15}>
        <div className="marquee-testimonials__header">
          <p className="eyebrow">Kind words</p>
          <h2 className="marquee-testimonials__title">From the people who shoot here.</h2>
        </div>
      </AnimatedContent>
      <AnimatedContent distance={80} duration={0.9} ease="power3.out" threshold={0.1}>
        <div className="marquee-testimonials__stage">
          <VerticalMarqueeDemo />
        </div>
      </AnimatedContent>
    </section>
  );
}
