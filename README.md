# Physical AI — Book in Docusaurus

This repository includes a Docusaurus site and a multi-chapter book "Physical AI — The Autonomous Humanoid." It provides labs and learning resources for ROS 2, Gazebo, NVIDIA Isaac, VLA, and more.

## Local Development

```powershell
# For PowerShell (Windows)
npm ci
npm run start

# For Linux / macOS
npm ci
npm run start
```

Open http://localhost:3000 to preview.

## Build

```powershell
# Build locally (PowerShell)

```

## Deploy

A GitHub Action will build and deploy to GitHub Pages when pushing to the `main` branch.

## Notes
- This site includes a custom book theme and fonts. You should have Internet access to fetch Google fonts or adapt them for offline use.
- The first draft includes placeholders for images and models. Replace or add assets in `static/img` and `static/models` as needed.

## Adding Book Content

- Add chapters and labs under `docs/physical-ai-book/` as Markdown or MDX files.
- Update `sidebars.js` to add new files to the `bookSidebar` or `tutorialSidebar` if you want them to appear in the left navigation.
- Use the provided components under `src/components` such as `ChapterHeader`, `Quiz`, `Maxim`, and `Achievement` for a consistent book layout and interactivity.
- For labs, create a directory under `docs/physical-ai-book/labs/` and include a `sample_submission/` folder if you'd like the autograder to check submissions.

If you'd like, I can maintain or add content to new chapters you provide — just paste the content and I’ll integrate it into the book.

If you want me to create a release preview step or a Netlify deployment step, ask me and I’ll add it.
### Try in Gitpod (Quick dev sandbox)
Open this repository in Gitpod: https://gitpod.io/#https://github.com/your-org/physical-ai-book

> Note: Gitpod is provided as a convenience to preview and edit the site. Heavy simulations (Gazebo, Isaac) may not run in a free Gitpod workspace; prefer cloud VMs or your local machine for heavy compute.
Not using SSH:
