import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { InvoiceFormData } from '@/app/page';

const styles = StyleSheet.create({
  page: { padding: 32, fontSize: 12 },
  section: { marginBottom: 12 },
  title: { fontSize: 18, marginBottom: 16, fontWeight: 'bold' },
  label: { fontWeight: 'bold' },
});

export function PDFInvoice({ data }: { data: InvoiceFormData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.title}>VAT Invoice</Text>
        </View>
        <View style={styles.section}>
          <Text><Text style={styles.label}>Invoice Number:</Text> {data.number}</Text>
          <Text><Text style={styles.label}>Company Name:</Text> {data.company}</Text>
          <Text><Text style={styles.label}>NIP:</Text> {data.nip}</Text>
          <Text><Text style={styles.label}>Issue Date:</Text> {data.issuedDate}</Text>
          <Text><Text style={styles.label}>Received Date:</Text> {data.receivedDate}</Text>
        </View>
        <View style={styles.section}>
          <Text><Text style={styles.label}>Net Amount:</Text> {data.net}</Text>
          <Text><Text style={styles.label}>VAT (23%):</Text> {data.vat}</Text>
          <Text><Text style={styles.label}>Gross Amount:</Text> {data.gross}</Text>
        </View>
      </Page>
    </Document>
  );
}
