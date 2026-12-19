Adam Bowling portfolio site

Plain HTML, CSS and JavaScript. No build step. GitHub Pages serves it as is.

Files
index.html     All the content. This is the only file you need to edit.
style.css      Look and layout
site.js        The scroll trace, project rows and light/dark switch
404.html       Page not found
favicon.svg    Browser tab icon
fonts/         Self-hosted fonts (Bricolage Grotesque and Newsreader)
assets/        Put your resume here as Adam-Bowling-Resume.pdf

How to fill it in
Open index.html in any text editor and search for these placeholders.
1. you@example.com and your-profile: your email and LinkedIn address (the hero, the Contact section and the links near it).
2. Hero: the one-line intro, graduation date and the status line.
3. Projects: copy one whole <li class="project">...</li> block for each project. Give each block's panel a new id (panel-4, panel-5) and use the same id in aria-controls.
4. Experience: copy one <li class="role">...</li> block per role. Delete the whole Experience section, and its link in the header, if you have nothing to list yet.
5. About: the two paragraphs, the education card and the toolkit groups.
6. Add your resume as assets/Adam-Bowling-Resume.pdf.
7. Colors: the :root block at the top of style.css holds every color for light and dark mode.

Preview on your computer
Open index.html in a browser, or run: python3 -m http.server

Publish
1. Copy everything in this folder into the root of the Adam-Bow.github.io repo (replace the old index.html), then commit and push.
2. In the repo, open Settings, then Pages, and deploy from the main branch, root folder.
3. For your own domain, type it into the Custom domain box on that same page. GitHub creates a CNAME file for you. At your domain registrar, point the domain at GitHub Pages using the DNS records in GitHub's custom domain guide, then turn on Enforce HTTPS when it becomes available.
