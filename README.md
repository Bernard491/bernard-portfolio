# Bernard Owusu — Portfolio Site (standalone, no Adobe subscription)

A replica of bernardowusu.myportfolio.com that you fully own and can edit yourself
— add, delete, reorder, and upload photos; edit your bio; change the cover image —
all from a browser, with no Adobe subscription and no code.

## How it works

- `index.html` / `project.html` / `contact.html` are the pages. They don't contain
  your content directly — they fetch it from two files at runtime:
  - `content/site.json` — your name, tagline, about/bio text, cover photo, socials
  - `content/projects.json` — every gallery: title, year, photos, videos
- `/admin` is your dashboard (powered by a free tool called Decap CMS). Log in
  there to add/edit/delete galleries and photos, or update your bio and cover —
  no HTML editing required, changes go live automatically.
- Because the pages just read those two JSON files, there's no "rebuild" step —
  edit in `/admin`, and the site updates itself.

**Note:** since the pages fetch content live, double-clicking `index.html` on
your Mac won't work (browsers block that for local files). Once it's hosted
(see below) it works normally — that's the only way to preview it properly.

## One-time setup (about 15 minutes, all free)

You need three free accounts working together: **GitHub** (stores the files),
**Netlify** (hosts the site + runs your login), and that's it — no credit card
anywhere in this flow.

1. **Create a GitHub account** at github.com if you don't have one.
2. **Create a new repository** (github.com → "+" → New repository). Name it
   anything, e.g. `bernard-portfolio`. Keep it Public or Private, either works.
3. **Upload this folder's contents** to that repo: on the repo page, click
   "uploading an existing file", then drag in everything from this
   `portfolio-site` folder (keep the folder structure). Commit.
4. **Create a free Netlify account** at netlify.com, then "Add new site" →
   "Import an existing project" → connect GitHub → pick your repo. Leave build
   settings as detected (there's a `netlify.toml` already telling it not to run
   a build). Deploy.
5. **Turn on Identity**: in your new Netlify site → Site configuration →
   Identity → Enable Identity.
6. **Turn on Git Gateway**: same Identity settings page → Services → Git
   Gateway → Enable Git Gateway.
7. **Invite yourself**: Identity tab → Invite users → enter your own email.
   You'll get an email with a link to set a password.
8. Go to `https://<your-site-name>.netlify.app/admin/`, log in with that email
   + password — you're in your dashboard.
9. **Custom domain** (optional, moves you fully off Adobe): Site configuration
   → Domain management → Add a domain → follow the DNS steps it gives you.

After that, day-to-day you just go to `yoursite.com/admin` to manage everything.

## What you can do in /admin

- **Site Settings** → edit your name, tagline, bio, cover photo, Instagram
  link, and contact email.
- **Galleries** → one entry per project. For each one you can:
  - Add a brand new gallery ("Add" button) — title, year, and a slug (used in
    the web address, e.g. `eygpt`)
  - Delete a gallery entirely (trash icon)
  - Add, remove, or drag-reorder photos inside a gallery
  - Upload a video (for the Videos gallery, or any other)
  - Drag whole galleries to reorder how they appear on the homepage

Every change needs one click to "Publish" in the top right, and it's live within
a minute or two.

## Which galleries have real photos right now

20 of your 28 projects are fully populated:

| Project | Slug | Images | Videos |
|---|---|---|---|
| Eygpt | eygpt | 12 | |
| DAZED MAGAZINE | dazed-magazine | 9 | |
| SeventhStores | seventhstores | 12 | |
| Faces (self-portraits) | me | 10 | |
| Gee Lee | gee-lee | 18 | |
| Tyiane | idk | 12 | |
| Kiera | kiera | 4 | |
| Egypt , Cairo | egypt-cairo | 12 | |
| Creative Faces JUL 25 | creative-faces-jul-25 | 12 | |
| Comfort | comfort | 12 | |
| IonfwKarl | ionfwkarl | 12 | |
| Rowenne | rowenne | 12 | |
| Teniola | teniola | 10 | |
| Patta | g | 12 | |
| Charlotte | charlotte | 12 | |
| Faces (its) | its | 12 | |
| Montell | hi | 5 | |
| Tumi | tumi | 12 | |
| kevin & Len | kevin-len | 12 | |
| Videos | vdeos | 7 stills | 1 |

8 still show "Gallery coming soon": Eliana, Cerrenuci, Polaroid, Collection
:Rest, Madmove 'Rest'- Photoshoot, Diego, Studio Sessions, Creative Faces
(2024) — either point me to the right folders and I'll fill them in, or add
photos yourself from `/admin` once it's set up.

Left unused because I couldn't tell which gallery they belonged to: `Tricks/`
and `izzy beats film:jacob:Eli/` in Film Shots, and `Peter cams Asian girl` /
`Delizah &me` (mostly PDFs/tickets, not photos) from your Downloads folders.

## The contact form

`contact.html` posts to your email via a free service called FormSubmit — no
backend needed. The **first** submission after you publish the site triggers a
one-time "activate this form" email to confirm you own the address; click it
once and it's live from then on.

## Leftover files (safe to ignore)

`img/`, `manifest.json`, and the individual files under `projects/*.html` are
from an earlier version of this build — the live site no longer uses them
(`projects/*.html` now just redirect to `project.html?slug=...` in case
anything had those links bookmarked). You can delete the `img/` folder and
`manifest.json` if you want to tidy up; everything the site actually uses now
lives in `content/` and `images/uploads/`.
