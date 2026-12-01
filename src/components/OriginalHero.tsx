import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { subscribeEmail } from "@/services/clubData";

export function OriginalHero() {
  const [heroEmail, setHeroEmail] = useState("");
  const [heroEmailStatus, setHeroEmailStatus] = useState("");

  return (
    <section className="hero-section">
      <div className="hero-copy">
        <h1>
          Foothill
          <br className="hero-title-break" /> <em>Startup Club</em>
        </h1>
        <p className="hero-description">Turning ideas into reality.</p>
        <div className="hero-actions">
          <a className="button button-cream" href="#join">
            Join the Club <ArrowUpRight size={17} />
          </a>
          <form
            className="hero-email-form"
            onSubmit={async (event) => {
              event.preventDefault();
              setHeroEmailStatus("");
              const { error } = await subscribeEmail(heroEmail);
              if (error) {
                setHeroEmailStatus("Could not join the email list.");
                return;
              }
              setHeroEmailStatus("You’re on the list.");
              setHeroEmail("");
            }}
          >
            <label className="sr-only" htmlFor="hero-email">
              Email address
            </label>
            <input
              id="hero-email"
              type="email"
              value={heroEmail}
              onChange={(event) => setHeroEmail(event.target.value)}
              required
              placeholder="Your email"
            />
            <button className="text-link light-link" type="submit">
              Join Our Email List <ArrowUpRight size={17} />
            </button>
            {heroEmailStatus && (
              <span className="hero-email-status" role="status">
                {heroEmailStatus}
              </span>
            )}
          </form>
        </div>
      </div>
      <div className="hero-crest-wrap">
        <div className="crest-tile">
          <img src="/foothill_startup_club_logo_vector.svg" alt="Foothill Startup Club crest" />
        </div>
      </div>
    </section>
  );
}
