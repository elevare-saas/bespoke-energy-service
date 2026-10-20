import { Button } from '../ui/Button';
import { heroImage } from '../../data/siteContent';

const heroTitleLines = [
  'Secure your',
  'Renewable',
  'Energy System.',
  'Guarantee',
  'Reliability & optimal Use.',
];

export function HeroSection() {
  let titleCharacterIndex = 0;

  return (
    <section className="hero" id="section-renewable-protection-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(5,11,21,.38), #050b15 98%), url("${heroImage}")` }}>
      <video
        aria-hidden="true"
        autoPlay
        className="hero-video"
        loop
        muted
        playsInline
        poster={heroImage}
        preload="auto"
        src="/video.mp4"
      />
      <div className="hero-content">
        <h1 aria-label="Secure your Renewable Energy System. Guarantee Reliability & optimal Use.">
          {heroTitleLines.map((line, lineIndex) => (
            <span
              className={`hero-title-line${lineIndex === heroTitleLines.length - 1 ? ' hero-title-accent' : ''}`}
              data-text={line}
              key={line}
            >
              {Array.from(line).map((character, characterIndex) => {
                const characterOrder = titleCharacterIndex++;
                const animationDelay = `${characterOrder * 32}ms`;
                const fragmentCount = 1 + ((character.charCodeAt(0) + characterOrder) % 4);

                return (
                  <span aria-hidden="true" className="hero-title-char" key={characterIndex}>
                    <span className="hero-title-glyph" style={{ animationDelay }}>{character === ' ' ? '\u00a0' : character}</span>
                    {character !== ' ' && (
                      Array.from({ length: fragmentCount }, (_, fragmentIndex) => (
                        <span
                          className={`hero-title-particle hero-title-particle-${fragmentIndex + 1}`}
                          key={fragmentIndex}
                          style={{ animationDelay }}
                        />
                      ))
                    )}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <div className="hero-actions">
          <Button href="#section-fit-system-check-intro">Explore Solar System</Button>
          <Button href="#section-battery-opportunity-calculator" secondary>Explore Battery Options</Button>
        </div>
      </div>
    </section>
  );
}
