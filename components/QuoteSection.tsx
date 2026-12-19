import { site } from "@/data/content";

export function QuoteSection() {
  return (
    <section id="about" className="intro" aria-label="About Sthalam">
      <p>
        A space to shoot, record and get ready in {site.location} —{" "}
        <span>Sthalam brings a fully lit shooting floor, a three-camera podcast studio and a private makeup suite under one roof.</span>
      </p>
    </section>
  );
}
