import type { ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./brand";

export function Entrance({ onOpened }: { onOpened: () => void }): ReactElement | null {
  const [opening, setOpening] = useState(false);
  const [visible, setVisible] = useState(true);
  const openButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.body.classList.add("entrance-active");
    openButton.current?.focus();
    return () => {
      document.body.classList.remove("entrance-active");
    };
  }, []);
  useEffect(() => {
    if (!opening) {
      return () => {};
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        setVisible(false);
        document.body.classList.remove("entrance-active");
        document.querySelector<HTMLElement>("#invitation-title")?.focus();
        onOpened();
      },
      reduced ? 0 : 1500,
    );
    return () => {
      window.clearTimeout(timer);
    };
  }, [opening, onOpened]);
  if (!visible) {
    return null;
  }
  return (
    <div
      className={`entrance ${opening ? "is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Invitation officielle"
    >
      <div className="veil veil-top" />
      <div className="veil veil-bottom" />
      <div className="veil-line" aria-hidden="true" />
      <div className="entrance-content">
        <span className="eyebrow">
          <Sparkles size={15} /> Invitation officielle
        </span>
        <Brand className="entrance-logo" />
        <span className="ornament" aria-hidden="true">
          ✧
        </span>
        <h1>
          Vous êtes
          <br />
          <em>invité(e)</em>
        </h1>
        <p className="entrance-subtitle">Bouchra Unique Interior à Djoloff Expo</p>
        <div className="entrance-date">
          <span>16 — 19 DÉCEMBRE 2026</span>
          <span>DAKAR · 2ᵉ ÉDITION</span>
        </div>
        <Button
          ref={openButton}
          className="entrance-open"
          size="lg"
          onClick={() => {
            setOpening(true);
          }}
          disabled={opening}
        >
          Cliquer pour ouvrir <ArrowRight />
        </Button>
        <p className="entrance-bottom">Une rencontre autour de l’art de vivre.</p>
      </div>
      <div className="entrance-foot">
        BOUCHRA UNIQUE INTERIOR <span>DJOLOFF EXPO · DAKAR</span>
      </div>
    </div>
  );
}
