# MyCustomCV

[Espanol](README.md) | **English**

A local CV/resume builder made with HTML, CSS, and JavaScript. Edit your content,
customize the layout, and try different designs with a live preview.

**No server, installation, or internet connection is required for everyday use.**

## Features

- **63 design options:** 19 base templates and 44 presets.
- Editing of personal information, photos, and sections.
- Free-text sections, entry lists, and tags.
- Reordering with arrow buttons or drag and drop.
- Colors, fonts, text sizes, spacing, and custom CSS.
- A **Free** template with header, sidebar, main content, and footer zones.
- Configurable section widths and content columns.
- Different heading styles and skill levels displayed as tags, bars, or dots.
- Illustrative thumbnails and fictional demo data for each design.
- Spanish and English interface.
- An ATS template, advisory checks, and optional JSON-LD metadata.
- A dockable or floating editor.

Base templates have fixed layouts; zone settings apply to the Free template.
Thumbnails illustrate the layout and colors, but are not exact screenshots of
the resume.

## Template previews

Real screenshots of all **63 designs**, using Alex Rivera's fictional demos.
The GIF advances automatically every 3 seconds, showing three resumes per slide.
It works on GitHub; there are no slider controls and no JavaScript is required.

![Animated tour of all 63 CV designs](docs/previews/templates.gif)

<details>
<summary>Explore static examples in detail</summary>

Click an image to enlarge it without animation.

| Modern (sidebar) | Sidebar with round photo | Dark green, right sidebar |
| --- | --- | --- |
| [<img src="docs/previews/modern.png" width="240" alt="Modern CV with a dark sidebar">](docs/previews/modern.png) | [<img src="docs/previews/foto.png" width="240" alt="CV with a purple sidebar and round photo">](docs/previews/foto.png) | [<img src="docs/previews/preset-2.png" width="240" alt="Dark green CV with a right sidebar">](docs/previews/preset-2.png) |

| Lilac with band headings | Light blue timeline, no sidebar | ATS (single column, plain text) |
| --- | --- | --- |
| [<img src="docs/previews/preset-17.png" width="240" alt="Lilac CV with band headings">](docs/previews/preset-17.png) | [<img src="docs/previews/preset-11.png" width="240" alt="CV with a light blue timeline and no sidebar">](docs/previews/preset-11.png) | [<img src="docs/previews/ats.png" width="240" alt="Single-column, plain-text ATS CV">](docs/previews/ats.png) |

</details>

Screenshots use English standard headings; demo descriptions retain their
original language. These are examples, not personal data or real credentials.

## Quick start

1. Download or copy the entire project folder.
2. Open [index.html](index.html) in a modern browser with JavaScript enabled.
3. If this is your first time, enter your information under **Content** and choose
   a template under **Design**. If you already have a JSON file exported by
   MyCustomCV, click **Import JSON** to restore your resume without retyping it.
4. Save a backup with **Export JSON**, or use **Print / PDF**.

Keep `css/`, `js/`, `designs/`, and `lib/` alongside the HTML file. Copying only
`index.html` is not enough to run the editor.

Node.js is only needed to rebuild the design catalog or run tests; it is not
needed to use the application.

## Working with templates and demos

Selecting another template changes the design, **not your data**.

The **Design** tab offers two independent actions:

| Action | Result |
| --- | --- |
| **Apply layout** | Reorders recognized sections, applies their recommended layout, and adds missing sections as empty sections. Preserves text, entries, the photo, and general design settings. |
| **Load design demo** | Replaces the content and settings with the selected design's sample after asking for confirmation. |

Custom and duplicate sections are not removed when applying a layout. Empty
sections remain in the editor but do not appear in the resume until they contain
content.

The demos feature **Alex Rivera**, with fictional software engineering, design,
or project management profiles. Their employers, education, and certifications
are examples, not real credentials.

**Export your JSON before loading a demo if you want to keep your work.**

## Languages

The selector at the top switches the interface between **Espanol / English** and
remembers your choice.

It also changes standard resume headings in the editor, preview, and downloaded
HTML: Contact, Profile, Experience, Education, Skills, Languages, and
Certifications.

**It does not automatically translate descriptions, personal information, or
custom headings.** Original content is preserved when switching languages.

Translations and their engine are in [js/i18n.js](js/i18n.js). They load through
a local script to keep working with `file://`, without requesting JSON files
through `fetch()`.

## Saving, importing, and exporting

- **Automatic saving:** resume content and design settings are stored in the
  browser's `localStorage`; the interface language and editor position are also
  remembered.
- **Export JSON:** downloads your content and settings for backup or restoration
  through **Import JSON**.
- **JSON Resume:** downloads a representation of supported fields in that
  format. It does not replace a full backup: it does not include all settings or
  custom sections. Review dates, which are exported exactly as entered.
- **Import PDF (LinkedIn):** lets you select a PDF and attempt to extract its
  data. It was originally developed for LinkedIn profile PDFs, but you can also
  try other resume PDFs. It replaces the content after confirmation;
  compatibility depends on the format, and results need review.
- **Download HTML:** exports the resume with embedded styles, without the editor.
- **Print / PDF:** opens the browser's print dialog; choose to save as PDF and
  review page breaks before confirming.

### Importing a resume from PDF

If you have a resume in PDF format, you can try to recover its information for
editing without typing everything manually:

1. Export the current resume's JSON first if you want to keep it.
2. Click **Import PDF (LinkedIn)** and select a PDF from your computer.
3. Confirm replacement of the current content.
4. Review the imported information and correct names, dates, sections, or text
   that were not interpreted correctly.
5. Customize the design and use **Export JSON** to save an editable backup.

Although the button mentions LinkedIn, **you can try PDFs from other sources**.
The importer was optimized for LinkedIn profile layouts: other formats, column
layouts, or headings may produce incomplete or incorrect results, or an import
error.

The PDF must contain selectable text. **OCR is not included** for converting
scans or images into text. The importer does not reproduce the PDF's original
design either: it attempts to recover content for use with MyCustomCV templates.
Files are read locally, without uploading them to a server.

### Saving your resume and editing it again, entirely offline

Create your resume, export it, save it on your computer, and resume editing
whenever you want, **without internet access, accounts, or a server**:

#### First time: create your resume and its JSON file

1. Open [index.html](index.html). If there is no resume saved in that browser,
   the editor displays sample information to help you get started.
2. Replace it with your own name, contact information, profile, experience,
   education, and any other sections you need. You can also add a photo.
3. Choose and customize your design, then check the preview.
4. Click **Export JSON**. Your browser downloads a file named `cv.json`:
   this is your editable backup.
5. Save it wherever you prefer. You can rename it, for example,
   `my-resume-2026-11.json`, to identify it and keep different versions.

**You do not need to create or write the JSON manually:** the application
generates it from your resume's content and settings.

#### Already have your JSON? Import it and continue

1. Open [index.html](index.html), even without an internet connection.
2. Click **Import JSON** and select the file you previously saved using
   **Export JSON**.
3. The editor restores your information, sections, photo, and design settings.
   **You do not need to fill everything in again from scratch.**
4. Make your changes and review the preview.
5. Click **Export JSON** again to save an updated version. You can also download
   the HTML or generate a PDF to share your resume.

**Import JSON replaces the open resume; it does not merge the two files.**
Export your current content first if you want to keep it before importing
another file.

Changes are saved in the browser, but **do not automatically modify the JSON
file you imported**. Export again to update your backup. Your browser may
download a copy under another name; keep the latest version or manually replace
the previous one.

#### What the JSON contains

It is a text file containing your structured resume data:

- `data`: personal information, photo, and sections, including their text and
  entries.
- `design`: selected template, colors, font, and other visual settings.

If a photo has been loaded, it is included in the backup. The JSON does not
contain a copy of the application or its CSS files; you also need the MyCustomCV
folder to edit it visually.

Use **Export JSON**, not **JSON Resume**, for this saving and editing workflow.
A JSON file from another tool is not necessarily compatible with **Import JSON**.

Your `cv.json` is a personal file: **you do not need to copy it into the project
or modify template configurations or demos**.

The downloaded HTML can be opened independently offline and modified manually
with a text editor, but **it does not include the visual editor**. To continue
visual editing, keep the JSON and the entire project folder; an exported HTML or
PDF does not replace that editable backup.

Local storage **is not a backup**. Clearing browser data, switching browsers, or
moving the project may affect recovery of your content. The behavior of
`localStorage` with `file://` depends on the browser. Keep JSON backups,
especially if you include a large photo.

The application does not include a remote storage service or translation API.
Protect your exported files: they contain personal information and may include
your photo.

## ATS compatibility

To support automated reading, use the **ATS** template, one column, standard
headings, and plain-text skills.

Editor warnings are advisory: **they do not guarantee passing recruitment
filters**. JSON-LD and JSON Resume also do not guarantee that external systems
will recognize every field. Always review the final file.

## Project structure

```text
mycustomcv/
├── index.html
├── css/
│   └── app.css
├── js/
│   ├── app.js
│   ├── i18n.js
│   └── design-content.js
├── designs/
│   ├── catalog.json
│   ├── data.js
│   ├── README.txt
│   ├── modern/
│   │   ├── style.css
│   │   ├── thumbnail.svg
│   │   ├── config.json
│   │   └── demo.json
│   ├── ... other base templates
│   └── presets/
│       └── ... preset folders
├── lib/
│   ├── pdf.min.js
│   ├── pdf.worker.min.js
│   └── linkedin-parser.js
├── scripts/
│   └── build-design-data.cjs
└── tests/
    ├── i18n.test.cjs
    └── design-content.test.cjs
```

The engine is shared: each design supplies data and CSS, not a separate copy of
the JavaScript engine.

## Customizing a design

Each design folder contains:

- `style.css`: visual rules for the template or preset.
- `thumbnail.svg`: illustrative thumbnail.
- `config.json`: identifier, settings, and recommended sections with their
  layout.
- `demo.json`: fictional sample data in the editor's import format.

Examples: [Modern configuration](designs/modern/config.json) and
[Modern demo](designs/modern/demo.json).

Resources are registered in [designs/catalog.json](designs/catalog.json).
[designs/data.js](designs/data.js) is generated from the catalog, configurations,
and demos to allow the HTML to be opened directly.

After editing the catalog, a configuration, or a demo, run this command from the
project root:

```bash
node scripts/build-design-data.cjs
```

Do not edit `designs/data.js` manually: the next build will overwrite your
changes. Editing only CSS or a thumbnail does not require rebuilding the catalog.

New base templates that need a different HTML structure also require support in
the engine and selector; creating a folder does not register them automatically.

## Validation

With a modern version of Node.js that supports the `node:test` runner:

```bash
node scripts/build-design-data.cjs --check
node --check js/app.js
node --check js/i18n.js
node --check js/design-content.js
node --test tests/*.test.cjs
```

Tests cover heading translation, preservation of custom headings, applying
layouts without losing content, missing recommendations, and correspondence
between the JSON files and generated catalog.

To check the complete experience, open the HTML directly and test demos, language
switching, photo uploads, and export. Pagination depends on the content and must
also be checked in print preview.

## License

MyCustomCV's own code is released under the **BSD Zero Clause (0BSD)** license.
See [LICENSE](LICENSE).

You may use, copy, modify, and redistribute it for any purpose, including
commercial use, free of charge or for a fee. It does not require attribution,
publication of your changes, or redistribution under the same license.
The software is provided without warranties.

This license does not replace the licenses of third-party components.
In particular, [PDF.js](https://mozilla.github.io/pdf.js/), included in
[lib/pdf.min.js](lib/pdf.min.js) and
[lib/pdf.worker.min.js](lib/pdf.worker.min.js), retains its
[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) license and the Mozilla
Foundation notices in its files. Follow those terms when redistributing it.

The project license also does not change the rights associated with personal
information, photos, or other content users include in their resumes.
