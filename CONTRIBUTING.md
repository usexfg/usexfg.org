# Contributing to usexfg.org

This repository is the static source for https://usexfg.org.

## Making a change

1. Fork and branch from `master`.
2. Edit the HTML/CSS/JS directly — there is no build step.
3. Preview locally (`python3 -m http.server 8000`) and check the page at
   mobile and desktop widths before opening a PR.
4. Keep copy changes factual and consistent with `wightpaper.pdf` and the
   `fuego-suite`/`fuego-valise` READMEs — don't introduce claims that
   contradict the protocol docs.

## Reporting issues

Open an issue for broken links, rendering bugs, or outdated content, with the
page URL and browser/device if relevant.

## Security

See `SECURITY.md` for how to report a vulnerability (e.g. a dependency with a
known CVE in `js/`, or a page that could be used for phishing/spoofing).
