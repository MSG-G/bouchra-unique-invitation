import type { Model } from "@/config/bouchra";
import type { ReactElement } from "react";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, MessageCircle } from "lucide-react";
import { Smoke } from "@/components/invitation/incense";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { bouchra, models } from "@/config/bouchra";

export function Collection(): ReactElement {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Model | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const filtered = models.filter((model) =>
    model.name.toLocaleLowerCase("fr").includes(search.trim().toLocaleLowerCase("fr")),
  );
  const photo = selected?.photos[photoIndex];
  return (
    <section id="collection" className="collection section-wrap">
      <div className="section-heading">
        <div>
          <span className="eyebrow">L’art de parfumer vos intérieurs</span>
          <h2>
            Notre collection <em>d’encensoirs</em>
          </h2>
        </div>
        <span className="collection-count">{models.length} modèles</span>
      </div>
      <div className="collection-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Rechercher un modèle"
            placeholder="Rechercher un modèle…"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
            }}
          />
        </label>
      </div>
      <div className="product-grid">
        {filtered.map((model) => (
          <article className="product" key={model.id}>
            <Button
              variant="ghost"
              className="product-image-button"
              aria-label={`Découvrir ${model.name}`}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setPhotoIndex(0);
                setSelected(model);
              }}
            >
              <span className="product-photo">
                <img src={model.photos[0]?.url} alt="" width={853} height={1280} loading="lazy" />
                {model.photos[0]?.smokeOrigin !== undefined && (
                  <Smoke origin={model.photos[0]?.smokeOrigin} />
                )}
              </span>
              <span className="photo-badge">
                {model.photos.length > 1 ? `${model.photos.length} photos` : model.photos[0]?.label}
              </span>
              <span className="product-view">
                <ArrowUpRight size={20} />
              </span>
            </Button>
            <div className="product-name">
              <h3>{model.name}</h3>
            </div>
            <p>{model.description}</p>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="empty-state">Aucun modèle ne correspond à votre recherche.</p>
      )}
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null);
          }
        }}
      >
        <DialogContent
          className="gallery-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <div className="gallery-image">
            {photo !== undefined && (
              <div className="gallery-photo" key={photo.url}>
                <img
                  src={photo.url}
                  alt={`${selected?.name} — ${photo.label}`}
                  width={853}
                  height={1280}
                />
                {photo.smokeOrigin !== undefined && <Smoke origin={photo.smokeOrigin} />}
              </div>
            )}
          </div>
          <div className="gallery-info">
            <span className="eyebrow">La collection Bouchra</span>
            <DialogTitle className="gallery-title">{selected?.name}</DialogTitle>
            <DialogDescription>{selected?.description}</DialogDescription>
            <p className="photo-label">{photo?.label}</p>
            {selected !== null && selected.photos.length > 1 && (
              <div className="gallery-controls">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Photo précédente"
                  title="Photo précédente"
                  onClick={() => {
                    setPhotoIndex(
                      (photoIndex + selected.photos.length - 1) % selected.photos.length,
                    );
                  }}
                >
                  <ChevronLeft />
                </Button>
                <span aria-live="polite">
                  {photoIndex + 1} / {selected.photos.length}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Photo suivante"
                  title="Photo suivante"
                  onClick={() => {
                    setPhotoIndex((photoIndex + 1) % selected.photos.length);
                  }}
                >
                  <ChevronRight />
                </Button>
              </div>
            )}
            {bouchra.whatsapp.length > 0 && (
              <Button asChild>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/${bouchra.whatsapp}?text=${encodeURIComponent(`Bonjour Bouchra, je souhaite me renseigner sur l’encensoir ${selected?.name}.`)}`}
                >
                  <MessageCircle /> Se renseigner sur ce modèle
                </a>
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
