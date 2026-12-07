import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { expoEndsAt, expoOpensAt } from "@/config/bouchra";

export function Smoke({
  className = "",
  origin,
}: {
  className?: string;
  origin?: readonly [number, number];
}): ReactElement {
  return (
    <span
      className={`invitation-smoke ${className}`.trim()}
      style={origin === undefined ? undefined : { left: `${origin[0]}%`, top: `${origin[1]}%` }}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </span>
  );
}

const profile = [
  { y: 0, radius: 5, finish: "gold" },
  { y: 7, radius: 9, finish: "gold" },
  { y: 18, radius: 5, finish: "gold" },
  { y: 34, radius: 13, finish: "gold" },
  { y: 46, radius: 26, finish: "gold" },
  { y: 49, radius: 29, finish: "gold" },
  { y: 60, radius: 47, finish: "blue" },
  { y: 75, radius: 65, finish: "blue" },
  { y: 89, radius: 69, finish: "blue" },
  { y: 108, radius: 58, finish: "blue" },
  { y: 126, radius: 38, finish: "blue" },
  { y: 139, radius: 22, finish: "gold" },
  { y: 148, radius: 27, finish: "gold" },
  { y: 153, radius: 39, finish: "gold" },
  { y: 158, radius: 40, finish: "gold" },
];

function ExpoCountdown(): ReactElement {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= expoEndsAt) {
        window.clearInterval(timer);
      }
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const seconds = now === null ? null : Math.max(0, Math.ceil((expoOpensAt - now) / 1000));
  const units =
    seconds === null
      ? []
      : [
          { label: "Jours", value: Math.floor(seconds / 86_400) },
          { label: "Heures", value: Math.floor(seconds / 3600) % 24 },
          { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
          { label: "Secondes", value: seconds % 60 },
        ];

  return (
    <div className="expo-countdown">
      <h3>Ouverture de Djoloff Expo</h3>
      <p>
        <time dateTime="2026-12-16T16:00:00Z">Mercredi 16 décembre 2026 à 16 h</time> · Dakar
      </p>
      {seconds === 0 ? (
        <p className="expo-countdown-status">
          {now !== null && now >= expoEndsAt
            ? "L’exposition est terminée."
            : "L’exposition est ouverte."}
        </p>
      ) : (
        <dl
          className="expo-countdown-units"
          role="timer"
          aria-label="Temps restant jusqu’à l’ouverture"
        >
          {units.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{String(value).padStart(2, "0")}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function IncenseBurner(): ReactElement {
  return (
    <section className="incense-finale" aria-labelledby="incense-finale-title">
      <h2 id="incense-finale-title">
        L’encensoir <em>en mouvement</em>
      </h2>
      <div className="incense-stage">
        <div
          className="incense-model"
          role="img"
          aria-label="Encensoir bleu et doré en trois dimensions"
        >
          {profile.slice(1).flatMap((end, index) => {
            const start = profile[index];
            if (start === undefined) {
              return [];
            }
            return Array.from({ length: end.y - start.y }, (_, step) => {
              const y = start.y + step;
              const radius =
                start.radius + ((end.radius - start.radius) * step) / (end.y - start.y);
              return (
                <span
                  aria-hidden="true"
                  className={`incense-disc incense-disc-${end.finish}`}
                  key={y}
                  style={{ top: y, width: radius * 2, height: radius * 2 }}
                />
              );
            });
          })}
        </div>
        <Smoke className="incense-stage-smoke" />
      </div>
      <ExpoCountdown />
      <a className="incense-collection-link" href="#collection">
        Découvrir la collection
      </a>
    </section>
  );
}
