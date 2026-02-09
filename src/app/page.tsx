"use client";
import { useState } from "react";
import InvoiceForm from "../components/InvoiceForm";
import InvoicePreview from "../components/InvoicePreview";

export interface InvoiceFormData {
  nip: string;
  company: string;
  number: string;
  issuedDate: string;
  receivedDate: string;
  net: string;
  gross: string;
  vat?: string;
}

export default function Home() {
  const [preview, setPreview] = useState<InvoiceFormData | null>(null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50">
      <main className="flex w-full max-w-5xl gap-8 p-8">
        <div className="flex-1 flex items-center justify-center">
          <InvoiceForm onPreview={setPreview} />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <InvoicePreview data={preview} />
        </div>
      </main>
    </div>
  );
}
