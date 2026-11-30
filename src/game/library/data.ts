import { AGES } from '../content';
import { INVESTIGATIONS } from '../investigation';
import { buildCatalogue, type Catalogue } from './catalogue';

let cat: Catalogue | null = null;

/** The catalogue of everything in the game, built once on first use. */
export function getCatalogue(): Catalogue {
  if (!cat) cat = buildCatalogue(AGES, INVESTIGATIONS);
  return cat;
}
