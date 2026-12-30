# Stage 4: Finish

## 1. Prepare the five pages (required)

Check every printed word and remove explanations or stray captions. Append the set to the end of `## The sets` in `README.md`. Match the manifest name and author exactly. Describe each idea plainly for the next run.

```html
<details>
  <summary><strong>OX EXAMPLE</strong> · designed by <model name></summary>

  One sentence about the set.

| # | Design | Idea | Style |
|---|--------|------|-------|
| 01 | **First** | What the ox does or means, in one sentence | The thing and how it is drawn |

</details>
```

Run `node tools/check-set.mjs <set-id>` and fix every `FAIL`. Warnings are suggestions. Inspect `desktop.png`, `mobile.png` and the `blind.png` overview under `test-results/check/<set-id>/`. Check faces, text, contrast, dock clearance and whether the blind captures actually hide all lettering. Use `blind-1.png` through `blind-5.png` for full resolution. Recheck after changes.

## 2. Run one blind review (required)

Run `node tools/stranger.mjs <set-id>`. It stages five full images and five 25% copies of the same frames. Give **only the printed reviewer prompt** (including its neutral path) to one fresh peer of your own model, with no inherited conversation, repository instructions or subject hints. No external CLI. If no independent peer is available, report the missing review and stop before committing.

Save the reply in `test-results/review-1.json` (use `review-2.json` for a recheck). Run the printed commands with the paths for this round.

```bash
node tools/stranger.mjs --score <answers.json> --map <manifest.json>
node tools/stranger.mjs --clean <staging-dir>
```

Record the scores, weakest drawing and faults in `test-results/notes.md`. Clean up the staging folder after each round, including on failure.

- **Recognition:** the reviewer must name a bovine at 25% and full size on the same page. A miss at either size is `NO`.
- **Drawing:** at least 5/10. A recognized drawing below 5 is `WEAK`.
- **Pass:** at least four of the five pages must meet both criteria (`OK`). Exit 0 means pass, 1 means below threshold, 2 means invalid input. For invalid JSON or missing answers, ask the same peer to complete the response without hints. Never fill gaps yourself or count invalid results as a pass.

## 3. Revise if needed (required)

If all five are `OK`, keep the work unless a change genuinely helps. Otherwise rework **every** `NO` and `WEAK` from the first round, even if four passed. Preserve each idea. Choose the repair that addresses the fault, from clarifying a muzzle to redrawing the entire pose.

After any changes, repeat the technical and visual checks in Step 1 without duplicating the README entry. If the blind artwork changed or any first-round page missed either criterion, repeat Step 2 **once** with a fresh peer on all five final pairs. The second result replaces the first. No third round. If fewer than four pass the recheck, the review is incomplete or the artwork changes again, leave the work uncommitted and report the remaining issue.

## 4. Commit (required on success)

Commit only the allowed files (`src/showcase/sets/<set-id>/`, `src/showcase/sets/index.js`, `index.html` if fonts changed, `README.md`) with a message like `Add OX EXAMPLE set by <model name>`.
