# PDF Generation Requirements

We consider three approaches for generating PDFs:

1. **Frontend Generation (React):**
   - Libraries:
     - `react-pdf`
     - `jsPDF` + `html2canvas`
2. **Backend Generation (Next.js API route / Server Actions):**
   - Full HTML + CSS rendering
   - Security
   - Consistent results
3. **Puppeteer for PDF Generation from HTML/CSS:**
   - Renders the page like a browser
   - Supports print CSS
   - Ideal for pixel-perfect layouts

Folders `api` and `invoice` for displaying the invoice page are already created.

**Styling:** Use shadcn + Tailwind CSS. Propose a visually appealing, modern layout (not black-and-white).

**Alternative:** Implement DOCX generation as an alternative to PDF.

**Input data:** Invoice data will come from the `InvoiceForm` component.
