# Pivot

Pivot checks two limits for a rigid rectangular item, a clear doorway and an ideal right-angle corridor. It can rule out a case within that model. Other results are **unknown** and need separate assessment. The app runs locally and shows a schematic and measurement checklist.

Will a 200 × 80 rectangle pass through a doorway if every measurement could be off by 2?

| Doorway | Result | Why |
| --- | --- | --- |
| [70 units](ruled-out.json) | **Ruled out in this model** | Even the narrowest item (78) exceeds the widest opening (72). |
| [90 units](example.json) | **Unknown** | Passing the width check alone cannot establish that the item fits. |

**[Change the doorway width](https://project-demos.alx21.chatgpt.site/pivot/)** · [Demo source](https://github.com/agammann/pivot/blob/main/docs/try-it.html)

## Try it

Install Node.js 20 or newer; no packages, network, or account are needed.

```sh
node serve.mjs
```

Open the printed loopback address and press Ctrl+C to stop. Change the numeric fields to update the schematic and check. The diagram is illustrative and not to scale; it does not depict a path or swept area. Save and open portable JSON projects, or print the measurement checklist. Values remain on your device unless you share the saved file. The default example is synthetic. Use a single consistent unit for all values.

Run `node --check app.mjs`, `node --check serve.mjs`, `node --test` and `node pivot.mjs example.json` to verify the source and command-line example.

### Compare two synthetic projects

```sh
node pivot.mjs example.json
node pivot.mjs ruled-out.json
```

Both commands print an `optimisticLineLimit` of about 288.5. This is the maximum length of a zero-thickness line that can turn when both corridors are as wide as the measurements allow. It gives no measure of clearance between the item and the walls. Even a shorter item can catch on the corner because it has width.

The default project returns **Unknown**. Neither check rules it out, and a fit remains unproven. In the browser, change only **Door opening** from 90 to 70 or use **Open project** to load `ruled-out.json`. Expect **Ruled out in this model**. Even with uncertainty of ±2, the narrowest item (78) exceeds the widest doorway (72). Reopen `example.json` to restore the defaults.

For the browser regression check, run `npm ci`, `npx playwright install chromium`, then `npm run test:browser`. This covers the initial diagram, door changes, saving and opening a project, a manual edit made during an import, and desktop and mobile layouts. Browser tooling is a development dependency. Set `PIVOT_BROWSER_CHANNEL` to `msedge` or `chrome` to use an installed browser.

## Method and limitations

Uncertainty is a non-negative absolute error applied independently to each measurement. Margin is added to all sides of the item. The door check compares the smallest possible item dimension plus twice the margin against the largest possible clear opening. The turn check compares the smallest possible long dimension plus twice the margin against the ideal zero-thickness line bound `(a^(2/3) + b^(2/3))^(3/2)` for infinite unobstructed corridors of the largest possible widths. A rectangle with its margin contains a line of that length, so failing this optimistic bound rules it out in the ideal model. Each comparison uses a small floating-point tolerance near equality. Inputs that overflow the calculation produce an error. Passing either check does not provide a path. This assumes a rigid rectangle moving at floor level through the complete opening and right-angle turn.

There is no path search, swept-path drawing, Roomshift integration, arbitrary route segments, obstacles, finite corridor lengths, door thickness, stairs, height, tilt, lifting, weight or handling assessment. Measure protrusions and real clearances. Do not use this result to establish safety or whether a real move is possible. Missing or invalid input is rejected rather than guessed.

## Context

[ItemFits](https://itemfits.com/what-itemfits-checks) already checks doors, turns and more of a route. [Passage](https://artwaste.land/tools/passage/) already offers local 3D route planning and portable projects. [Sweet Home 3D](https://www.sweethome3d.com/) addresses room and furniture planning. This is a comparison and measurement aid, not a novelty claim or a general planner. The original integration hypothesis remains untested: ask existing Roomshift users whether keeping route measurements with their room project adds value before investing further. No Roomshift source or project data was used.

Original code is MIT licensed; see [LICENSE](LICENSE).
