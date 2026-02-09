import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const data = await req.json();
  // Prosty HTML faktury na podstawie danych (możesz rozbudować o stylowanie Tailwind/shadcn)
  const html = `
    <html>
      <head>
        <meta charset="utf-8" />
        <title>VAT Invoice</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          h1 { color: #2563eb; }
          .section { margin-bottom: 16px; }
          .label { font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>VAT Invoice</h1>
        <div class="section"><span class="label">Invoice Number:</span> ${data.number}</div>
        <div class="section"><span class="label">Company Name:</span> ${data.company}</div>
        <div class="section"><span class="label">NIP:</span> ${data.nip}</div>
        <div class="section"><span class="label">Issue Date:</span> ${data.issuedDate}</div>
        <div class="section"><span class="label">Received Date:</span> ${data.receivedDate}</div>
        <div class="section"><span class="label">Net Amount:</span> ${data.net}</div>
        <div class="section"><span class="label">VAT (23%):</span> ${data.vat}</div>
        <div class="section"><span class="label">Gross Amount:</span> ${data.gross}</div>
      </body>
    </html>
  `;

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=invoice-${data.number || 'preview'}.pdf`,
    },
  });
}
