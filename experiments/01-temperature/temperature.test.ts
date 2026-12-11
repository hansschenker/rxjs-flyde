import assert from "node:assert/strict";
import { test } from "node:test";
import { runFlow } from "@flyde/loader";
import { lastValueFrom, toArray } from "rxjs";
import { toFahrenheit$ } from "./temperature";

const cases = [
  { celsius: -40, fahrenheit: -40 },
  { celsius: 0, fahrenheit: 32 },
  { celsius: 20, fahrenheit: 68 },
  { celsius: 37, fahrenheit: 98.6 },
  { celsius: 100, fahrenheit: 212 },
] as const;

const assertClose = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `Expected ${expected}; got ${actual}`);

for (const { celsius, fahrenheit } of cases) {
  test(`RxJS reference: ${celsius} Celsius`, async () => {
    const values = await lastValueFrom(toFahrenheit$(celsius).pipe(toArray()));
    assert.equal(values.length, 1);
    assertClose(values[0], fahrenheit);
  });

  test(`Flyde parity: ${celsius} Celsius`, { timeout: 15000 }, async () => {
    const result = await runFlow<{ celsius: number }, { fahrenheit: number }>(
      "experiments/01-temperature/temperature.flyde",
      { celsius },
      { root: process.cwd(), debuggerUrl: "" },
    );
    const reference = await lastValueFrom(toFahrenheit$(celsius));
    assertClose(result.fahrenheit, fahrenheit);
    assertClose(result.fahrenheit, reference);
  });
}
