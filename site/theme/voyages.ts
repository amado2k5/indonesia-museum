// The harbours of each voyage in sailing order (schema/voyages.json). A voyage is a chapter of the museum told as a sea
// route; the list is the museum's own and every statement in it names its source.
import { ownSchema } from './parts.ts';

export type Cite = { id: string; loc?: string; url?: string };
export type Harbour = {
  place: string; why: string; src: Cite;
  /** What the ships carried from here, and the days of sailing from the harbour before: only where a source gives them. */
  carried?: string; days?: number;
};
export type Voyage = { harbours: Harbour[]; order?: { says: string; src: Cite } };

let held: Record<string, Voyage> | undefined;
const all = (): Record<string, Voyage> => (held ??= ownSchema<{ voyages: Record<string, Voyage> }>('voyages').voyages);

/** The harbours of a voyage; none when the museum has not fixed them yet. */
export const harboursOf = (voyage: string): Harbour[] => all()[voyage]?.harbours ?? [];
export const voyageOf = (voyage: string): Voyage | undefined => all()[voyage];

/** The voyages that called at a place, each with the place of the harbour in its line. */
export function callsAt(place: string): { voyage: string; at: number; harbours: Harbour[] }[] {
  return Object.entries(all()).flatMap(([voyage, v]) => {
    const at = v.harbours.findIndex((x) => x.place === place);
    return at < 0 ? [] : [{ voyage, at, harbours: v.harbours }];
  });
}
