import { describe, expect, it } from "vitest";
import { attendanceDates, collectionRedirectMs, companionChoices, models } from "@/config/bouchra";
import { rsvpSchema } from "@/lib/rsvp-schema";

describe("Règles de confirmation Bouchra", () => {
  it("autorise uniquement les quatre dates du 16 au 19 décembre 2026", () => {
    expect(attendanceDates.map((date) => date.id)).toEqual([
      "2026-12-16",
      "2026-12-17",
      "2026-12-18",
      "2026-12-19",
    ]);
    expect(
      rsvpSchema.safeParse({ name: "Awa Diop", dates: ["2026-12-20"], companions: 0 }).success,
    ).toBe(false);
  });
  it("autorise plusieurs dates et exige au moins une date", () => {
    expect(
      rsvpSchema.safeParse({ name: "Awa Diop", dates: ["2026-12-16", "2026-12-19"], companions: 0 })
        .success,
    ).toBe(true);
    expect(rsvpSchema.safeParse({ name: "Awa Diop", dates: [], companions: 0 }).success).toBe(
      false,
    );
  });
  it("limite les accompagnants aux entiers de 0 à 10", () => {
    expect(companionChoices).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const companions of [-1, 11, 1.5]) {
      expect(
        rsvpSchema.safeParse({ name: "Awa Diop", dates: ["2026-12-17"], companions }).success,
      ).toBe(false);
    }
    expect(
      rsvpSchema.safeParse({ name: "Awa Diop", dates: ["2026-12-17"], companions: 10 }).success,
    ).toBe(true);
  });
  it("ouvre la collection après exactement 7 secondes", () => {
    expect(collectionRedirectMs).toBe(7000);
  });
  it("prévoit ouverture à 16 h et exposition de 9 h à 20 h", () => {
    expect(attendanceDates[0]?.hours).toBe("À 16 h");
    expect(attendanceDates.slice(1).map((date) => date.hours)).toEqual([
      "9 h – 20 h",
      "9 h – 20 h",
      "9 h – 20 h",
    ]);
  });
  it("présente onze modèles et regroupe les trois photos Safar", () => {
    expect(models.map((model) => model.name)).toEqual([
      "Bouchra",
      "Safar",
      "Sakina",
      "Fatkha",
      "Noura",
      "Ramses",
      "Kenza Coupe",
      "Duo Coupe",
      "Rondelle XXL",
      "Duo Abeilles",
      "La Dily",
    ]);
    expect(models.find((model) => model.id === "safar")?.photos).toHaveLength(3);
  });
});
