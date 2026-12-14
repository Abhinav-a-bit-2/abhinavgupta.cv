# Abhinav Gupta

Personal portfolio at [abhinavgupta.cv](https://abhinavgupta.cv). GitHub Pages serves the files in the repository root directly.

## Update the site

1. Edit copy and links in `index.html`. In the timeline, add an `li` with dates and a linked project title, newest first. For major projects, add the `featured` class and an SVG illustration.
2. Edit `style.css` for layout and colors. The rotating trefoil lives in `knot.js`.
3. Replace `Abhinav-Gupta.pdf` with a public copy when updating the resume. Check for private contact information before committing.
4. Run `py -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. Check narrow and wide layouts, links, and the resume download.
5. Commit and push to `main`. Check the Pages deployment in GitHub Actions and verify the custom domain. Keep `CNAME` unchanged unless changing domains.

No install or build step is required.
