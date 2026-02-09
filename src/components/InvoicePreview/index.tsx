import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import type { InvoiceFormData } from '@/app/page';

export default function InvoicePreview({ data }: { data: InvoiceFormData | null }) {
  if (!data) {
    return (
      <Card className="w-full max-w-lg h-full flex items-center justify-center text-zinc-800">
        <span>Fill in the form to preview the invoice</span>
      </Card>
    );
  }
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>VAT Invoice Preview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div>
          <strong>Invoice Number:</strong> {data.number}
        </div>
        <div>
          <strong>Company Name:</strong> {data.company}
        </div>
        <div>
          <strong>NIP:</strong> {data.nip}
        </div>
        <div>
          <strong>Issue Date:</strong> {data.issuedDate}
        </div>
        <div>
          <strong>Received Date:</strong> {data.receivedDate}
        </div>
        <div>
          <strong>Net Amount:</strong> {data.net}
        </div>
        <div>
          <strong>VAT (23%):</strong> {data.vat}
        </div>
        <div>
          <strong>Gross Amount:</strong> {data.gross}
        </div>
      </CardContent>
    </Card>
  );
}
