# Whitepapers

PDFs in this folder are served for **View** and **Download** on the Resources page.

## The State of Performance Testing 2026

The source document is the Word file:

`Resources/WhitePapers/WP01_The State of Performance Testing in 2026.docx`

To have **View** show the same content as that document (as PDF):

1. **Option A:** Install [LibreOffice](https://www.libreoffice.org/) and run:
   ```bash
   npm run generate:whitepapers
   ```
   The script will convert the .docx to PDF and overwrite `state-of-performance-testing-2026.pdf`.

2. **Option B:** In Word, open the .docx → **File → Save As** → choose **PDF** → save as:
   `public/whitepapers/state-of-performance-testing-2026.pdf`
   (replace the existing file.)

After that, **View** and **Download** will both use the same PDF content as your Word document.


