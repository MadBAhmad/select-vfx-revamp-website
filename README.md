# Select VFX Studio, Next.js site

Next.js 14 (App Router, TypeScript). Static pages, ready for Vercel or any Node host.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Routes
/  /studio  /work  /services  /contact  /insights  /blogs  /blog/<slug> (12 articles)

## Structure
- content/pages/*.html and content/blog/*.html : page markup and styles (edit text here)
- lib/pages.ts : reads those files, builds titles, descriptions, canonical, Open Graph, robots
- components/PageShell.tsx : renders a page (styles, JSON-LD, markup)
- components/ScriptRunner.tsx : runs the original scripts (three.js globe, Lenis smooth scroll, loader, reel)
- public/ : img/ (posters, thumbnails, blog covers, logo, Charles photo), reel.mp4, robots.txt, sitemap.xml, llms.txt
- app/layout.tsx : fonts and Organization JSON-LD (Charles Jeyakumar, IMDb link)

## Notes
- three.js r128 and Lenis load from CDN (cdnjs, jsdelivr), so the browser needs internet.
- Pages link to each other with normal links (full page loads), which keeps the cinematic page transition.
- To add a blog: add content/blog/<slug>.html, a card in content/pages/blogs.html, and a line in public/sitemap.xml.
- Film posters with actors' faces need clearance from the rights holders before public launch.
