import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Menu,
  Phone,
  Share2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/invitation/brand";
import { Entrance } from "@/components/invitation/entrance";
import { Collection } from "@/components/invitation/collection";
import { IncenseBurner, Smoke } from "@/components/invitation/incense";
import { Rsvp } from "@/components/invitation/rsvp";
import { bouchra } from "@/config/bouchra";
import { getRsvpSettings } from "@/lib/rsvp.functions";

const title = "Bouchra Unique Interior à Djoloff Expo — Invitation";
const description =
  "Découvrez la collection d’encensoirs Bouchra Unique Interior à la 2ᵉ édition de Djoloff Expo, du 16 au 19 décembre 2026 à Dakar.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => getRsvpSettings(),
  component: Invitation,
});

function Invitation() {
  const settings = Route.useLoaderData();
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [shopNoticeOpen, setShopNoticeOpen] = useState(false);
  const onInvitationOpened = useCallback((): void => {
    setInvitationOpened(true);
  }, []);
  useEffect(() => {
    if (!invitationOpened) {
      return () => {};
    }
    const timer = window.setTimeout(() => {
      setShopNoticeOpen(true);
    }, 8_000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [invitationOpened]);
  useEffect(() => {
    if (!shopNoticeOpen || rsvpOpen) {
      return () => {};
    }
    const timer = window.setTimeout(() => {
      setShopNoticeOpen(false);
    }, 4_000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [shopNoticeOpen, rsvpOpen]);
  const [confirmed, setConfirmed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shared, setShared] = useState(false);
  const [shareError, setShareError] = useState("");
  const onOpenChange = useCallback((open: boolean): void => {
    setRsvpOpen(open);
  }, []);
  useEffect(() => {
    try {
      setConfirmed(window.localStorage.getItem("bouchra-presence-confirmed") === "true");
    } catch {
      setConfirmed(false);
    }
  }, []);
  const share = async (): Promise<void> => {
    const url =
      bouchra.publicUrl.length > 0
        ? bouchra.publicUrl
        : (window.location.href.split("#")[0] ?? window.location.href);
    try {
      if (navigator.share === undefined) {
        await navigator.clipboard.writeText(url);
        setShared(true);
      } else {
        await navigator.share({ title, text: description, url });
      }
    } catch {
      setShareError(
        "Le partage n’a pas abouti. Vous pouvez copier l’adresse depuis votre navigateur.",
      );
    }
  };
  return (
    <>
      <Entrance onOpened={onInvitationOpened} />
      {shopNoticeOpen && !rsvpOpen && (
        <aside className="shop-notice" aria-label="Boutique Bouchra Unique Interior">
          <MapPin className="shop-notice-icon" aria-hidden="true" />
          <div>
            <p role="status">
              <strong>Visitez notre boutique à Dakar</strong>
              <span>{bouchra.shopAddress}</span>
            </p>
            <a href={bouchra.shopMapsUrl} target="_blank" rel="noreferrer">
              Voir l’itinéraire <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            className="shop-notice-close"
            aria-label="Fermer la notification de la boutique"
            onClick={() => {
              setShopNoticeOpen(false);
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </aside>
      )}
      <header className="site-header">
        <a href="#invitation" aria-label="Bouchra — L’invitation">
          <Brand />
        </a>
        <nav
          className={menuOpen ? "site-nav menu-open" : "site-nav"}
          aria-label="Navigation principale"
        >
          {[
            ["invitation", "L’invitation"],
            ["collection", "La collection"],
            ["infos", "Infos pratiques"],
            ["contact", "Boutique"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => {
                setMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          {!confirmed && (
            <Button
              className="header-rsvp"
              onClick={() => {
                setRsvpOpen(true);
              }}
            >
              Confirmer ma présence <ArrowUpRight />
            </Button>
          )}
          <Button
            className="menu-button"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
            }}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <main>
        <section id="invitation" className="invitation-section section-wrap">
          <div className="invitation-spread">
            <div className="invitation-top">
              <span className="eyebrow">
                <span className="tiny-dot" /> Invitation officielle
              </span>
              <span className="edition-label">DJOLOFF EXPO · 2ᵉ ÉDITION</span>
            </div>
            <div className="invitation-copy">
              <span className="eyebrow">L’art de vivre, le plaisir de se rencontrer</span>
              <h1 id="invitation-title" tabIndex={-1}>
                Bouchra
                <br />
                <em>Unique Interior</em>
              </h1>
              <div className="title-rule" />
              <p className="invitation-lead">
                Vous êtes invité(e)
                <br />à Djoloff Expo.
              </p>
              <p className="invitation-text">
                Bouchra Unique Interior a le plaisir de vous inviter à découvrir sa collection
                d’encensoirs du 16 au 19 décembre 2026 à la Chambre de Commerce de Dakar.
              </p>
              <div className="invitation-buttons">
                {confirmed ? (
                  <span className="confirmed-label">
                    <Check size={17} /> Présence confirmée
                  </span>
                ) : (
                  <Button
                    size="lg"
                    onClick={() => {
                      setRsvpOpen(true);
                    }}
                  >
                    Confirmer ma présence <ArrowUpRight />
                  </Button>
                )}
                <Button size="lg" variant="link" asChild>
                  <a href="#collection">
                    Découvrir la collection <ArrowRight />
                  </a>
                </Button>
              </div>
              <p className="exhibitor-label">
                BOUCHRA UNIQUE INTERIOR <span>EXPOSANT</span>
              </p>
            </div>
            <div className="invitation-photo">
              <img
                src={bouchra.cover}
                alt="Encensoir Safar bleu et doré de Bouchra Unique Interior"
                width={853}
                height={1280}
                fetchPriority="high"
              />
              <Smoke />
            </div>
          </div>
        </section>
        <Collection />
        <section id="infos" className="practical-section">
          <Smoke className="section-smoke" />
          <div className="section-wrap">
            <span className="eyebrow">Retrouvons-nous à Dakar</span>
            <div className="section-heading">
              <h2>
                Dates et <em>lieu de l’exposition</em>
              </h2>
              <span className="edition-label">DÉCEMBRE 2026</span>
            </div>
            <div className="schedule-grid">
              <article className="schedule-card">
                <span className="schedule-number">16</span>
                <div>
                  <span className="eyebrow">Mercredi 16 décembre</span>
                  <h3>Ouverture & cocktail</h3>
                  <p>
                    <Clock3 size={16} /> À partir de 16 h
                  </p>
                  <small>Cérémonie d’ouverture de Djoloff Expo, suivie d’un cocktail.</small>
                </div>
                <CalendarDays className="schedule-icon" />
              </article>
              <article className="schedule-card">
                <span className="schedule-number">17–19</span>
                <div>
                  <span className="eyebrow">Du jeudi 17 au samedi 19 décembre</span>
                  <h3>L’exposition</h3>
                  <p>
                    <Clock3 size={16} /> De 9 h à 20 h chaque jour
                  </p>
                  <small>Rencontrez Bouchra Unique Interior et découvrez la collection.</small>
                </div>
                <CalendarDays className="schedule-icon" />
              </article>
            </div>
            <div className="location-row">
              <MapPin className="location-icon" />
              <div>
                <h3>
                  Chambre de Commerce, d’Industrie
                  <br />
                  et d’Agriculture de Dakar
                </h3>
                <p>
                  1, place de l’Indépendance, Dakar
                  {bouchra.stand.length > 0 ? ` · Stand ${bouchra.stand}` : ""}
                </p>
              </div>
              <Button variant="outline" size="lg" asChild>
                <a href={bouchra.mapsUrl} target="_blank" rel="noreferrer">
                  Itinéraire vers l’exposition <ArrowUpRight />
                </a>
              </Button>
            </div>
            {bouchra.buildingPhoto.length > 0 && (
              <img
                className="building-photo"
                src={bouchra.buildingPhoto}
                alt="Chambre de Commerce de Dakar"
                loading="lazy"
              />
            )}
            <div className="share-row">
              <Button
                variant="link"
                onClick={() => {
                  void share();
                }}
              >
                <Share2 size={17} />
                {shared ? "Lien copié" : "Partager l’invitation"}
              </Button>
            </div>
            {shareError.length > 0 && <p role="status">{shareError}</p>}
          </div>
        </section>
        <section id="contact" className="contact-section section-wrap">
          <Smoke className="section-smoke" />
          <span className="eyebrow">Bouchra Unique Interior</span>
          <h2>
            Notre <em>boutique à Dakar</em>
          </h2>
          <div className="shop-location">
            <address>
              <MapPin size={20} aria-hidden="true" />
              {bouchra.shopAddress}
            </address>
            <Button size="lg" asChild>
              <a href={bouchra.shopMapsUrl} target="_blank" rel="noreferrer">
                Itinéraire vers la boutique <ArrowUpRight />
              </a>
            </Button>
            <div className="shop-phones">
              {bouchra.phones.map(({ number, label }) => (
                <Button key={number} variant="outline" size="lg" asChild>
                  <a href={`tel:${number}`}>
                    <Phone aria-hidden="true" /> {label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </section>
        <IncenseBurner />
      </main>
      <footer className="site-footer section-wrap">
        <Brand />
        <div>
          <span>Bouchra Unique Interior</span>
          <small>Décoration · Poterie · Parfums d’intérieur</small>
        </div>
        <div className="footer-social">
          {bouchra.instagram.length > 0 && (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={bouchra.instagram}
                aria-label="Instagram Bouchra"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="0.7" />
                </svg>
              </a>
            </Button>
          )}
          {bouchra.facebook.length > 0 && (
            <Button variant="link" asChild>
              <a href={bouchra.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </Button>
          )}
          <span>© 2026 Bouchra Unique Interior</span>
        </div>
      </footer>
      <Rsvp
        open={rsvpOpen}
        onOpenChange={onOpenChange}
        onConfirmed={() => {
          setConfirmed(true);
        }}
        available={settings.available}
        formUrl={settings.formUrl}
      />
    </>
  );
}
