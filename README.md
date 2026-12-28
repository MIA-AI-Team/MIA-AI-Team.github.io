# MIA AI Team

[English homepage](https://mia-ai-team.github.io/) · [الصفحة العربية](https://mia-ai-team.github.io/index-ar.html)

The AI team at M.I.A Robotics, Alexandria University, shares research, competition results, project case studies, articles and training opportunities here.

## Local preview

Install Node.js 24 and run these commands from the repository root.

```sh
node build.cjs
node check.cjs
```

Open `dist/index.html` or `dist/index-ar.html` in your browser. No package installation is required. Rebuild after editing the source. The generated `dist/` directory is ignored by Git.

## Editing the site

| File or directory | Contents |
| --- | --- |
| `data/content.js` | Projects, awards, research areas, article metadata, team photos and links |
| `data/articles.js` | English article text, diagrams and quizzes |
| `layout.template.html` | Shared header, navigation, footer and search dialog |
| `build.cjs` | Page templates, Arabic text, publication citations, search indexes, sitemap and legacy redirects |
| `js/` | Site interactions, article reader, point cloud and illustrative demos |
| `images/`, `styles/` | Optimized images and responsive light and dark themes |
| `vendor/katex/` | Local math rendering assets and license |
| `check.cjs` | Checks generated links, anchors, language pairs and JavaScript syntax |

Project demos use synthetic data or scripted answers. Arabic pages include translated walkthroughs and summaries. The full technical articles remain in English. GitHub statistics and Google Fonts use the network when available.

## GitHub Pages

[Pages workflow](.github/workflows/pages.yml) builds and checks the site on pull requests into `main`, on pushes to `main` or the migration branch, and on manual runs. Only pushes to `main` and manual runs on `main` publish the checked `dist/` artifact. The deployment job uses the `github-pages` environment and the built-in GitHub token.

In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Check the [Actions run](https://github.com/MIA-AI-Team/MIA-AI-Team.github.io/actions/workflows/pages.yml) after merging. The default public URL is `https://mia-ai-team.github.io`. Set `SITE_URL` in the build step if the site moves to a custom domain.

The previous article paths under `/posts/embeddings/` and `/posts/knowledge-distillation/` redirect to the new reader. Before merging, preview both languages, verify the mobile menu and try the quizzes and project demos.

## Credits

See [LICENSE](LICENSE) for the original starter license. Article authors and licenses appear in each reader. KaTeX retains its [own license](vendor/katex/LICENSE).
