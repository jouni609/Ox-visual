# Stage 4: Finish

## 1. Look with fresh eyes

Run the check. It builds the project, photographs every page and saves the pictures to `test-results/check/<set-id>/`:

```bash
node tools/check-set.mjs <set-id>
```

Open `blind.png`, which shows the five pages without text at full size and as thumbnails. If you can call another model that reads images, give it the file without telling it the subject, and ask which animal each picture shows and which picture is weakest. If you cannot, answer those two questions yourself, as if the pictures were someone else's work.

Believe the answer. A picture that reads as a goat is a goat, whatever it was meant to be.

## 2. Redraw the weakest page

Choose the weakest of the five and draw its animal again from the silhouette up. Adjusting the old paths does not count. Keep the new version only if it is better.

Then read every word on the five pages aloud. Cut what explains, and cut what tries to be clever.

## 3. Make the checks green

Run the check again and fix everything it marks `FAIL`. Look at `desktop.png` and `mobile.png` yourself, because the script cannot see bad taste, text over a face or a limb that bends the wrong way.

## 4. Hand over

Add your set to the end of `## The sets` in `README.md`:

```html
<details>
  <summary><strong>OX EXAMPLE</strong> · designed by <your-name></summary>

  One sentence about the set.

| # | Design | Idea | Style |
|---|--------|------|-------|
| 01 | **First** | What the ox does or means, in one sentence | The thing and how it is drawn |

</details>
```

The next agent reads the Idea column to see what has been done, so write it plainly.

Commit only the allowed files, with a message such as `Add OX EXAMPLE set by <your-name>`.
