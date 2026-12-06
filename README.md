# Everyday Tools

Static, self-contained tools with a shared site theme.

## Shared assets

- `assets/styles.css` contains the shared layout, colors, and theme tokens.
- `assets/theme.js` handles the persisted light/dark theme toggle.
- Each page can load its own stylesheet and script for tool-specific UI and behavior.

## Adding a tool

1. Create a folder for the tool with an `index.html`, plus tool-specific CSS/JS only when needed.
2. Load `../assets/styles.css` and `../assets/theme.js` from the tool page.
3. Add a catalog card linking to the new folder in the root `index.html`.

The root catalog is static HTML, so new tool links are added there explicitly.
