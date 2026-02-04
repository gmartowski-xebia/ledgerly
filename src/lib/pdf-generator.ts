import { jsPDF } from 'jspdf'

export interface InvoiceData {
  number: string
  clientName: string
  clientEmail: string
  amount: number
  issuedDate?: Date
  dueDate?: Date
  items: Array<{
    description: string
    quantity: number
    unitPrice: number
    total: number
  }>
}

export function generateInvoicePDF(invoice: InvoiceData): jsPDF {
  const doc = new jsPDF()

  // Add title
  doc.setFontSize(20)
  doc.text('INVOICE', 105, 20, { align: 'center' })

  // Add invoice details
  doc.setFontSize(12)
  doc.text(`Invoice Number: ${invoice.number}`, 20, 40)
  doc.text(`Client: ${invoice.clientName}`, 20, 50)
  doc.text(`Email: ${invoice.clientEmail}`, 20, 60)

  if (invoice.issuedDate) {
    doc.text(
      `Issued Date: ${invoice.issuedDate.toLocaleDateString()}`,
      20,
      70
    )
  }

  if (invoice.dueDate) {
    doc.text(`Due Date: ${invoice.dueDate.toLocaleDateString()}`, 20, 80)
  }

  // Add items header
  let yPosition = 100
  doc.setFontSize(14)
  doc.text('Items', 20, yPosition)
  yPosition += 10

  // Add items
  doc.setFontSize(10)
  invoice.items.forEach((item, index) => {
    doc.text(`${index + 1}. ${item.description}`, 20, yPosition)
    doc.text(`Qty: ${item.quantity}`, 120, yPosition)
    doc.text(`Price: $${item.unitPrice.toFixed(2)}`, 150, yPosition)
    doc.text(`Total: $${item.total.toFixed(2)}`, 170, yPosition)
    yPosition += 8
  })

  // Add total
  yPosition += 10
  doc.setFontSize(14)
  doc.text(`Total Amount: $${invoice.amount.toFixed(2)}`, 20, yPosition)

  return doc
}

export function downloadInvoicePDF(invoice: InvoiceData, filename?: string) {
  const doc = generateInvoicePDF(invoice)
  doc.save(filename || `invoice-${invoice.number}.pdf`)
}
