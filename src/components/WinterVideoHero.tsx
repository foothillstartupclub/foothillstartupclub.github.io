import { ArrowUpRight } from "lucide-react";

export function WinterVideoHero() {
  return (
    <section className="winter-hero" aria-label="Winter 2027 teaser">
      <div className="winter-hero-stage">
        <video
          className="winter-hero-video"
          src="/winter-2027-teaser.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <a className="winter-hero-signup" href="#join">
          Sign Up <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
