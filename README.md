# Lopez Fragrances

This export contains the Lopez Fragrances storefront, including the updated stock catalog, product photos, scent previews, and self-hosted Manrope and Inter fonts. The HTML, CSS, JavaScript, logo, product photography, and fonts are in `dist/`. The site runs without a framework, package installation, build step, environment variables, or a backend.

## Run locally

1. Extract the ZIP and open a terminal in the `Lopez-Fragrances` folder.
2. With Python 3 installed, serve `dist/` at the root of a local web server.

   ```sh
   python3 -m http.server 3000 --bind 127.0.0.1 --directory dist
   ```

   On Windows, use `py -3` in place of `python3`.

3. Open [the homepage](http://127.0.0.1:3000/) or [the catalog](http://127.0.0.1:3000/catalog/). Press Ctrl+C in the terminal to stop the server.

Serve the folder over HTTP. The catalog uses root-relative asset and navigation paths.

## Deploy to Vercel

1. Push the extracted project folder to a Git repository. Keep `vercel.json`, `package.json`, and `dist/` together at the repository root.
2. In Vercel, select **Add New → Project** and import that repository.
3. Use the following project settings. The included `vercel.json` sets the framework, output directory, and empty commands.

   | Setting | Value |
   | --- | --- |
   | Root Directory | Project root, where `vercel.json` lives |
   | Framework Preset | Other |
   | Install Command | Blank |
   | Build Command | Blank |
   | Output Directory | `dist` |

4. Select **Deploy**. Open the deployment URL and check both `/` and `/catalog/`.

For a CLI deployment with Node.js installed, run `npx vercel@latest` from the project root and follow the prompts to sign in and link or create a project. Run `npx vercel@latest --prod` when ready to publish to production. [Vercel static-site build settings](https://vercel.com/docs/builds#skipping-the-build-step)

## Project structure

```text
Lopez-Fragrances/
├── .gitignore
├── .openai/hosting.json
├── README.md
├── package.json
├── vercel.json
└── dist/
    ├── index.html
    ├── catalog/index.html
    └── assets/
        ├── catalog/
        ├── stock/
        └── site scripts, styles, fonts, logo, and images
```

The existing `.openai/hosting.json` is included for the original hosting setup. Vercel uses `vercel.json`.

Cart contents and the fragrance rotation use browser storage. WhatsApp and Instagram ordering open their respective services. The Instagram order action copies the order text for pasting into the chat and offers a manual copy option when clipboard access is unavailable.
