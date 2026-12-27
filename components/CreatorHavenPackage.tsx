import AnimatedContent from "@/components/AnimatedContent";
import StarBorder from "@/components/StarBorder";
import { bookingHref, packageOffer } from "@/data/content";

export function CreatorHavenPackage() {
  return (
    <section id="package" className="haven" aria-labelledby="haven-title">
      <AnimatedContent distance={80} duration={0.9} ease="power3.out" threshold={0.1}>
        <div className="haven__card">
          <div className="haven__lead">
            <p className="haven__eyebrow">{packageOffer.eyebrow}</p>
            <h2 id="haven-title" className="haven__title">{packageOffer.title}</h2>
            <StarBorder
              as="a"
              href={bookingHref("the Creator's Haven Package")}
              className="haven__cta"
              color="#ffffff"
              trailColor="#ffffff"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={999}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              theme="dark"
            >
              {packageOffer.cta} <span aria-hidden="true">→</span>
            </StarBorder>
          </div>
          <div className="haven__body">
            <p className="haven__copy">{packageOffer.body}</p>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
