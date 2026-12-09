# Asset Management Guide

All assets are self-contained inside `D:\PORTFOLIO\public\assets\`. The website does not read from `D:\Jahid_Portfolio_Assets` at runtime, so your original files remain untouched and the project deploys cleanly anywhere.

## Folder Organization

| Folder | Purpose | Currently Included |
| :--- | :--- | :--- |
| `public/assets/profile/` | Profile portrait used in the Hero section | `jahid-profile.png` |
| `public/assets/certificates/` | Certificate PDFs and PNG/JPG/WEBP images | 4 PDFs + 2 PNGs |
| `public/assets/achievements/` | Award trophies and ceremony photographs | 4 JPEGs |
| `public/assets/education/` | Optional campus/university photos | Ready for future additions |
| `public/assets/documents/` | Optional resume/CV PDFs | Ready for future additions |

## Replacing Your Profile Photo

1. Place your new portrait image (`.png`, `.jpg`, or `.webp`) inside `public/assets/profile/`.
2. Open `src/config/site.ts` and update `SITE_CONFIG.assets.profileImage`:
   ```ts
   assets: {
     profileImage: "/assets/profile/your-new-photo.png",
     profileImageAlt: "Portrait photograph of Md. Jahid Hasan",
   }
   ```
3. Use a well-lit vertical or near-square portrait (`object-top` framing is automatically applied so your face stays centered).

## Adding Certificates (PDF or Image)

1. Copy the certificate file (`.pdf`, `.png`, `.jpg`, `.jpeg`, or `.webp`) into `public/assets/certificates/` using a clean lowercase filename (avoid spaces when possible, e.g., `python-basics-2026.pdf`).
2. Register the certificate in `src/data/certificates.ts`:
   - Set `fileType: "pdf"` for PDF files or `fileType: "image"` for image files.
   - Set `fileUrl: "/assets/certificates/your-file-name.pdf"`.
   - Set `fileName: "your-file-name.pdf"` (used as the download filename).

### How PDF Certificates Work

- In the grid, PDF certificates render as clean architectural certificate cards showing the issuer, certificate type, title, and subject.
- Clicking **View Certificate** opens a modal with an embedded PDF viewer (`<iframe>`), plus **Open Original** (new tab) and **Download** buttons.

## Adding Achievement Photographs

1. Copy your photo into `public/assets/achievements/`.
2. Add a new entry to `src/data/achievements.ts`:
   - Use `category: "awards"` for trophy/crest/medal photos.
   - Use `category: "moments"` for ceremony or faculty presentation photos.

## Adding Project Screenshots

When you build your first projects:
1. Create a folder `public/assets/projects/` and save screenshots there (recommended 16:9 ratio, e.g. `1280x720`).
2. Reference `image: "/assets/projects/my-project.png"` inside `src/data/projects.ts`.
