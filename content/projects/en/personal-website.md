# Personal Website

## Technical Architecture

- **Frontend**: React, TypeScript, Vite, React Router, Tailwind CSS
- **Content**: Markdown and JSON files kept in the repo and managed with git, in Chinese and English
- **Interaction and visualization**: p5.js, matter-js, React Three Fiber
- **Deployment**: GitHub Actions builds and prerenders every page, then deploys to GitHub Pages

## Sections

### Home `/`

Includes an introduction, research-interest tags, featured projects, featured articles, and navigation cards to each section.

<figure>
  <img src="/images/projects/personal-website/home.png" width="1440" height="900" alt="Home page with name, tagline, research-interest tags, and featured project cards" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Home: introduction, research-interest tags, and featured projects</figcaption>
</figure>

### About `/about`

Includes a particle-animation header, skills, education, research interests, research and project outcomes, highlighted competitions and experience, hobbies, and a résumé download.

<figure>
  <img src="/images/projects/personal-website/about.png" width="1440" height="900" alt="About page scrolled to the bottom, with particles spelling About Me under the profile photo on the left and experience highlights, hobbies and a résumé download button on the right" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">About: particles spell About Me at the bottom of the page</figcaption>
</figure>

### Experience `/experience`

Includes a vertical timeline of main and secondary entries, each with dates, a type tag, and highlights; entries with photos can be opened to view them.

<figure>
  <img src="/images/projects/personal-website/experience.png" width="1440" height="900" alt="Experience page with a vertical timeline of main and secondary entries" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Experience: vertical timeline</figcaption>
</figure>

### Articles `/articles`

Includes an article list split into Academic, Technical, Reading Reflections, and Notes, filterable and sortable by keyword, rating, and date; article pages have the writing period, a summary, a table of contents, and previous/next links.

<figure>
  <img src="/images/projects/personal-website/articles.png" width="1440" height="900" alt="Article list page with section and filter chips" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Article list: sections and filters</figcaption>
</figure>

### Projects `/projects`

Includes the project list and each project's detail page; the list filters by keyword, tag, status, and date.

<figure>
  <img src="/images/projects/personal-website/projects.png" width="1440" height="900" alt="Project list page with tag and status filters" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Project list: tag and status filters</figcaption>
</figure>

### Knowledge Points

Includes clickable term cards in articles and projects, a detail page for each knowledge point (definition, usage in each project, related knowledge points), and a filterable list of all knowledge points.

<figure>
  <img src="/images/projects/personal-website/knowledge-term.png" width="1440" height="900" alt="Knowledge point detail page with a general definition, the in-project explanation, and the long-form entry" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Knowledge point page: definition, usage in each project, and long-form entry</figcaption>
</figure>

### Browsing Trail

As you click between articles, projects, and knowledge points, the top of the page shows the path taken, and clicking an earlier stop jumps back to where you were.

<figure>
  <img src="/images/projects/personal-website/trail.png" width="1440" height="900" alt="The TF-IDF knowledge page, with a browsing trail above the title reading Interactive Search › BM25 › TF-IDF" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Browsing trail: from a project through BM25 to TF-IDF (labels in Chinese)</figcaption>
</figure>

### Knowledge Graph `/knowledge/graph`

Includes a 3D force-directed graph of how knowledge points relate, with expandable categories, rotation, and zoom.

<figure>
  <img src="/images/projects/personal-website/knowledge-graph.png" width="1440" height="900" alt="Knowledge graph with one category expanded into individual terms and links" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Knowledge graph: 3D force-directed layout with a category expanded</figcaption>
</figure>

### Gallery `/gallery`

Includes a wall of p5.js generative art and interactive works, filterable by title, date, and interaction type; each work's page lets you interact with it directly.

<figure>
  <img src="/images/projects/personal-website/gallery.png" width="1440" height="900" alt="Gallery list page with generative art thumbnails arranged as a wall" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Gallery: the wall of works</figcaption>
</figure>

### Playground `/playground`

Includes entry points to the gallery, dreams, the component preview, and mini works.

<figure>
  <img src="/images/projects/personal-website/playground.png" width="1440" height="900" alt="Playground page with four cards linking to the gallery, dreams, component preview, and mini works" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Playground: entry cards</figcaption>
</figure>

### Dreams `/dreams`

Includes personal goals and their progress.

<figure>
  <img src="/images/projects/personal-website/dreams.png" width="1440" height="900" alt="Dreams page with a static list of things to do" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Dreams: a list of personal goals</figcaption>
</figure>

### Mini Works `/playground/mini-works`

Includes small interactive pieces from class assignments and practice.

<figure>
  <img src="/images/projects/personal-website/mini-works.png" width="1440" height="900" alt="Mini works list page" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" />
  <figcaption style="text-align: center;">Mini works: list page</figcaption>
</figure>

### Site-Wide Experience

- **Dark mode**: switching spreads the new color scheme in a circle.
- **Accessibility**: a skip-to-content link, visible keyboard focus, and respect for the system's reduce-motion setting.
- **SEO and sharing**: every page has its own title and Open Graph data, plus a 404 page.
- **Privacy**: no login system, no traffic analytics, and no third-party tracking.
