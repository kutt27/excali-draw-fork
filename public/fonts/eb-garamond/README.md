# EB Garamond Font Files

## Required Files

Place the following EB Garamond font files in this directory:

- `eb-garamond-v9-latin-regular.woff2` (recommended, best compression)
- `eb-garamond-v9-latin-regular.woff` (fallback for older browsers)
- `eb-garamond-v9-latin-regular.ttf` (fallback for even older browsers)
- `eb-garamond-v9-latin-regular.eot` (optional, for IE support)
- `eb-garamond-v9-latin-regular.svg` (optional, for legacy iOS)

## Where to Download

### Option 1: Google Fonts (Recommended)
1. Visit https://fonts.google.com/specimen/EB+Garamond
2. Click "Download family"
3. Extract the ZIP file
4. Copy the font files to this directory

### Option 2: Google Webfonts Helper
1. Visit https://gwfh.mranftl.com/fonts/eb-garamond?subsets=latin
2. Select "Regular 400" weight
3. Choose "Modern Browsers" or "Best Support" based on your needs
4. Download the font files
5. Copy them to this directory

### Option 3: Direct Download
You can also download from the official EB Garamond repository:
https://github.com/octaviopardo/EBGaramond12

## File Naming

**Important:** The files must be named exactly as shown above to match the CSS declarations in `excalidraw-app/fonts.css`.

If your downloaded files have different names, rename them to match:
- `EBGaramond-Regular.woff2` → `eb-garamond-v9-latin-regular.woff2`
- `EBGaramond-Regular.woff` → `eb-garamond-v9-latin-regular.woff`
- `EBGaramond-Regular.ttf` → `eb-garamond-v9-latin-regular.ttf`

## Verification

After adding the files, verify they're in place:

```bash
ls -la public/fonts/eb-garamond/
```

You should see:
```
eb-garamond-v9-latin-regular.woff2
eb-garamond-v9-latin-regular.woff
eb-garamond-v9-latin-regular.ttf
eb-garamond-v9-latin-regular.eot (optional)
eb-garamond-v9-latin-regular.svg (optional)

Quick fix (if you have the static TTFs in the `static/` folder)
-----------------------------------------------------------

If this directory already contains the `static/EBGaramond-Regular.ttf` (for
example from the Google Fonts ZIP), you can create the expected filenames
automatically. A helper script `fix-names.sh` is provided in this folder that
will copy the static TTF to `eb-garamond-v9-latin-regular.ttf` and attempt to
generate `woff`/`woff2` versions if your system has the appropriate tools
(ttf2woff / woff2_compress). Run it from the repository root or this
directory:

```bash
cd public/fonts/eb-garamond
./fix-names.sh
```

If the conversion tools aren't available the script will still create the
`.ttf` named file and print instructions for generating `woff`/`woff2` files.
```

## License

EB Garamond is licensed under the SIL Open Font License 1.1.
See: https://scripts.sil.org/OFL

You are free to use, modify, and distribute this font.

