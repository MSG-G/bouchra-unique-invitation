import type { ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, CalendarDays, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { attendanceDates, collectionRedirectMs, companionChoices } from "@/config/bouchra";
import { confirmAttendance } from "@/lib/rsvp.functions";
import { rsvpSchema } from "@/lib/rsvp-schema";

interface RsvpProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirmed: () => void;
  readonly available: boolean;
  readonly formUrl: string;
}
export function Rsvp({
  open,
  onOpenChange,
  onConfirmed,
  available,
  formUrl,
}: RsvpProps): ReactElement {
  const [name, setName] = useState("");
  const [dates, setDates] = useState<Array<string>>([]);
  const [companions, setCompanions] = useState(0);
  const [success, setSuccess] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const previousFocus = useRef<HTMLElement | null>(null);
  const submit = useServerFn(confirmAttendance);
  useEffect(() => {
    if (open) {
      previousFocus.current = document.querySelector<HTMLElement>(":focus");
    }
  }, [open]);
  const viewCollection = (): void => {
    onOpenChange(false);
    document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    if (!open || !success) {
      return () => {};
    }
    const timer = window.setTimeout(() => {
      onOpenChange(false);
      document.querySelector("#collection")?.scrollIntoView({ behavior: "smooth" });
    }, collectionRedirectMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [open, success, onOpenChange]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="rsvp-dialog"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          const trigger = previousFocus.current;
          if (trigger !== null && trigger.isConnected) {
            trigger.focus({ preventScroll: true });
          } else {
            document
              .querySelector<HTMLElement>("#invitation-title")
              ?.focus({ preventScroll: true });
          }
        }}
      >
        {success ? (
          <div className="confirmation-success">
            <span className="success-check" aria-hidden="true">
              <Check size={36} />
            </span>
            <DialogTitle>
              Merci, votre présence
              <br />
              est confirmée
            </DialogTitle>
            <DialogDescription>Nous avons hâte de vous retrouver à Djoloff Expo.</DialogDescription>
            <Button size="lg" onClick={viewCollection}>
              Voir les encensoirs <ArrowRight />
            </Button>
          </div>
        ) : (
          <>
            <span className="eyebrow">
              <CalendarDays size={15} /> Votre rendez-vous avec Bouchra
            </span>
            <DialogTitle className="rsvp-title">Confirmer ma présence</DialogTitle>
            <DialogDescription>Du 16 au 19 décembre 2026 · Dakar</DialogDescription>
            {!available && (
              <div className="rsvp-unavailable">
                <p>
                  {formUrl.length > 0
                    ? "Confirmez votre présence dans le formulaire Google."
                    : "Les confirmations ouvriront prochainement"}
                </p>
                {formUrl.length > 0 && (
                  <Button asChild>
                    <a href={formUrl} target="_blank" rel="noreferrer">
                      Ouvrir le formulaire Google <ArrowRight />
                    </a>
                  </Button>
                )}
              </div>
            )}
            {available && (
              <form
                className="rsvp-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  const parsedDates = attendanceDates
                    .filter((date) => dates.includes(date.id))
                    .map((date) => date.id);
                  setPending(true);
                  setError("");
                  void (async () => {
                    try {
                      const result = await submit({
                        data: rsvpSchema.parse({ name, dates: parsedDates, companions }),
                      });
                      if (result.success) {
                        try {
                          window.localStorage.setItem("bouchra-presence-confirmed", "true");
                        } catch {
                          setError(
                            "Votre présence est confirmée, mais cet appareil ne peut pas mémoriser ce choix.",
                          );
                        }
                        setSuccess(true);
                        onConfirmed();
                      } else {
                        setError(result.message);
                      }
                    } catch {
                      setError("L’enregistrement n’a pas abouti. Veuillez réessayer.");
                    } finally {
                      setPending(false);
                    }
                  })();
                }}
              >
                <label className="form-label">
                  Prénom et nom
                  <input
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                    }}
                    placeholder="Votre prénom et votre nom"
                    required
                    minLength={3}
                    maxLength={120}
                    autoComplete="name"
                  />
                </label>
                <fieldset>
                  <legend>Dates de présence</legend>
                  {attendanceDates.map((date) => (
                    <label className="date-option" key={date.id}>
                      <input
                        type="checkbox"
                        checked={dates.includes(date.id)}
                        onChange={(event) => {
                          setDates(
                            event.target.checked
                              ? [...dates, date.id]
                              : dates.filter((id) => id !== date.id),
                          );
                        }}
                      />
                      <span>
                        <strong>{date.date}</strong>
                        <small>
                          {date.label} · {date.hours}
                        </small>
                      </span>
                    </label>
                  ))}
                </fieldset>
                <label className="form-label">
                  Nombre d’accompagnants
                  <select
                    value={companions}
                    onChange={(event) => {
                      setCompanions(Number(event.target.value));
                    }}
                  >
                    {companionChoices.map((choice) => (
                      <option key={choice} value={choice}>
                        {choice === 0
                          ? "0 — Je viendrai seul(e)"
                          : `${choice} accompagnant${choice > 1 ? "s" : ""}`}
                      </option>
                    ))}
                  </select>
                </label>
                {error.length > 0 && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" disabled={pending || dates.length === 0}>
                  {pending ? <LoaderCircle className="spin" /> : <Check />}
                  {pending ? "Enregistrement…" : "Confirmer ma présence"}
                </Button>
              </form>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
