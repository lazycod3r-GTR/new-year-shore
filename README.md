# Beyond the Waves — New Year 2027

A four-page, video-led beach greeting website designed for GitHub Pages.

## 1. Add your four Pexels videos

The Pexels links are references to the original video pages. They are not direct MP4 file URLs, so download each clip from its Pexels page and place the MP4 files in `assets/videos/` with these exact names:

| Page | Pexels video | Save as |
|---|---|---|
| 1 | https://www.pexels.com/video/video-of-a-sea-and-island-9722403/ | `page-1.mp4` |
| 2 | https://www.pexels.com/video/video-of-water-crashing-on-the-beach-9722035/ | `page-2.mp4` |
| 3 | https://www.pexels.com/video/orange-red-sky-viewed-from-beach-shore-6195099/ | `page-3.mp4` |
| 4 | https://www.pexels.com/video/low-angle-view-of-crashing-waves-on-beach-shore-6003705/ | `page-4.mp4` |

Use the Pexels download option and follow the current Pexels license. Prefer a 1080p MP4 download (rather than 4K) for quicker loading on phones. Keep the downloaded clips reasonably compressed. Do not hotlink a temporary MP4 download URL from Pexels.

Optional: add poster images named `page-1-poster.jpg` through `page-4-poster.jpg` in the same folder. These are displayed while a video loads.

## 2. Add ocean ambience

Place a properly licensed ocean-wave ambience MP3 at:

`assets/audio/ocean.mp3`

The sound button is user-controlled. Audio does not autoplay, because browsers generally block autoplay with sound.

## 3. Publish using GitHub only (no localhost required)

1. Extract this ZIP on your computer.
2. Download the four videos and the ocean ambience MP3 as described above.
3. Open your GitHub repository in a browser.
4. Choose **Add file → Upload files**.
5. Upload the project contents: `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder with its files. Keep the folder structure exactly as shown.
6. Commit the upload.
7. In **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
8. Open your GitHub Pages URL. After each later change, upload/commit the changed files and refresh the site.

Important: Upload the extracted files and folders, not just this ZIP file. The four MP4 files can make the repository large, so compress them and keep an eye on GitHub's file-size limits.

## 4. Edit the personal note

The current page 3 and final wish copy are first drafts. Edit the visible text in `index.html` when you are ready. The words are intentionally written as a heartfelt expression without asking her for a response.

## 5. Project structure

```text
beyond-the-waves/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── videos/
    │   ├── page-1.mp4
    │   ├── page-2.mp4
    │   ├── page-3.mp4
    │   └── page-4.mp4
    └── audio/
        └── ocean.mp3
```

The starter ZIP does not include stock footage or audio files. You add the media you download and have permission to use.
