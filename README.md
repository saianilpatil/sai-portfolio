# Assignment 2: Sai's portfolio

This folder contains the same portfolio in two separate versions:

- `vanilla/`: HTML, CSS, and JavaScript.
- `react/`: React with Vite.

## Open the projects

For the vanilla version, open `vanilla/index.html` in a browser, or serve the `vanilla` folder with VS Code Live Server.

For the React version, install Node.js if needed, open a terminal in `react/`, then run:

```sh
npm install
npm run dev
```

Open the local address that Vite prints. To check a production build, run `npm run build`.

## Interactions

On a phone-sized screen, use **Menu** to show or hide the navigation. **Dark mode** switches themes and remembers the choice in the browser. Both versions implement the same behavior.

## Before sharing as a personal portfolio

The ZIP provided a cat illustration but no personal photo, so it remains a clearly labeled placeholder in both versions. Replace `vanilla/assets/cat.png` and `react/src/assets/cat.png` with your photo or project images if you want to personalize it further, and update the image descriptions.

Only this portfolio is shown as a project because the ZIP did not contain the other projects or verified URLs. The email link uses `saiapatil9@gmail.com` from the earlier conversation. A `mailto:` link requires a configured mail app or browser handler; visitors can copy the visible address instead.

The assignment instructions ask students to type and understand their own code. Review every file and follow your mentor's submission rules before submitting.

## Bonus: explain why React helped

The `Projects` component in `react/src/components/Projects.jsx` accepts project details as props. That means another project card can use the same markup without copying the whole card. The menu and theme switch use React state, so their labels and accessibility attributes update when the state changes. These are concrete examples of reusable components and predictable UI updates. Be ready to explain these in your own words.

## Bonus: publish the React version with GitHub Pages

1. Create a GitHub repository and put the **contents** of this `ASSIGNMENT-2` folder at its root. The repository should directly contain `react/`, `vanilla/`, and `.github/`.
2. Push the files to the repository's `main` branch. Keep `react/node_modules/` and `react/dist/` out of Git.
3. On GitHub, open **Settings → Pages** and choose **GitHub Actions** as the source.
4. Open the **Actions** tab and wait for **Deploy React portfolio to GitHub Pages** to succeed. Then open the URL shown in Pages settings and test the menu, theme, images, and links on your phone.
5. Share that live URL with your assignment submission.

The included workflow builds and publishes `react/`. The Vite configuration adjusts the asset path automatically for a normal GitHub repository URL. A live URL cannot exist until the repository is published under your GitHub account.
