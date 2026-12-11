import { map, of, type Observable } from "rxjs";
import { scale, offset } from "./domain";

// Cold, synchronous, one value followed by completion. No implicit sharing.
export const toFahrenheit$ = (celsius: number): Observable<number> =>
  of(celsius).pipe(map(scale), map(offset));
