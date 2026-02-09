import { useState, useRef } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { downloadInvoicePDF } from "@/lib/pdf-generator";
import type { InvoiceFormData } from "../../app/page";
import { PDFDownloadLink } from '@react-pdf/renderer';
import { PDFInvoice } from '../PDFInvoice/PDFInvoice';
import { exportInvoiceAsPDFFrontend } from '@/lib/pdf-export-frontend';
import { InvoicePreview } from '../InvoicePreview/InvoicePreview';

export default function InvoiceForm({ onPreview }: { onPreview: (data: InvoiceFormData) => void }) {
  const [form, setForm] = useState<InvoiceFormData>({
    nip: "",
    company: "",
    number: "",
    issuedDate: "",
    receivedDate: "",
    net: "",
    gross: "",
    vat: "",
  });
  const [showPDFDownload, setShowPDFDownload] = useState(false);
  const [pdfData, setPdfData] = useState<InvoiceFormData | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const net = parseFloat(form.net) || 0;
  const gross = parseFloat(form.gross) || 0;
  const vat = gross > 0 ? gross - net : net * 0.23;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleAdd() {
    onPreview({ ...form, vat: vat.toFixed(2) });
  }

  function handleExport() {
    const invoice = {
      number: form.number,
      clientName: form.company,
      clientEmail: "",
      amount: gross || net + vat,
      issuedDate: form.issuedDate ? new Date(form.issuedDate) : undefined,
      dueDate: form.receivedDate ? new Date(form.receivedDate) : undefined,
      items: [
        {
          description: "Service",
          quantity: 1,
          unitPrice: net,
          total: net,
        },
      ],
    };
    downloadInvoicePDF(invoice);
  }

  async function handleExportPDFFrontend() {
    if (previewRef.current) {
      await exportInvoiceAsPDFFrontend(previewRef.current, `invoice-${form.number || 'preview'}.pdf`);
    } else {
      alert('Invoice preview not found.');
    }
  }

  function handleExportPDFReact() {
    setPdfData({ ...form, vat: vat.toFixed(2) });
    setShowPDFDownload(true);
  }

  async function handleExportPDFBackend() {
    const response = await fetch('/api/pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, vat: vat.toFixed(2) }),
    });
    if (!response.ok) {
      alert('Failed to generate PDF.');
      return;
    }
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${form.number || 'preview'}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }

  function handleExportDOCX() {
    // TODO: Implement backend API route (docx) variant
    alert("DOCX export not implemented yet.");
  }

  return (
    <>
      <Card className="w-full max-w-md text-zinc-800">
        <CardHeader>
          <CardTitle>New VAT Invoice</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="nip">NIP</Label>
            <Input id="nip" name="nip" value={form.nip} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" name="company" value={form.company} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="number">Invoice Number</Label>
            <Input id="number" name="number" value={form.number} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="issuedDate">Issue Date</Label>
            <Input id="issuedDate" name="issuedDate" type="date" value={form.issuedDate} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="receivedDate">Received Date</Label>
            <Input id="receivedDate" name="receivedDate" type="date" value={form.receivedDate} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="net">Net Amount</Label>
            <Input id="net" name="net" type="number" value={form.net} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="gross">Gross Amount</Label>
            <Input id="gross" name="gross" type="number" value={form.gross} onChange={handleChange} />
          </div>
          <div>
            <Label>VAT (23%)</Label>
            <div className="border rounded px-3 py-2 bg-muted">{vat.toFixed(2)}</div>
          </div>
          <div className="flex flex-col gap-2">
            <Button type="button" onClick={handleAdd}>
              Add
            </Button>
            <Button type="button" variant="outline" onClick={handleExportPDFFrontend}>
              Export PDF (frontend)
            </Button>
            <Button type="button" variant="outline" onClick={handleExportPDFReact}>
              Export PDF (react-pdf)
            </Button>
            <Button type="button" variant="outline" onClick={handleExportPDFBackend}>
              Export PDF (backend)
            </Button>
            {showPDFDownload && pdfData && (
              <PDFDownloadLink
                document={<PDFInvoice data={pdfData} />}
                fileName={`invoice-${pdfData.number || 'preview'}.pdf`}
                className="mt-2 text-blue-600 underline text-sm"
              >
                {({ loading }) => loading ? 'Generating PDF...' : 'Download PDF'}
              </PDFDownloadLink>
            )}
          </div>
        </CardContent>
      </Card>
      {/* Dodaję niewidoczny podgląd faktury do wygenerowania PDF */}
      <div style={{ position: 'absolute', left: '-9999px', top: 0 }} ref={previewRef} aria-hidden="true">
        <InvoicePreview data={{ ...form, vat: vat.toFixed(2) }} />
      </div>
    </>
  );
}
