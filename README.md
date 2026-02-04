# Ledgerly

Next.js-based app for invoice management with TypeScript, TailwindCSS, Prisma, and comprehensive testing.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Database ORM**: [Prisma 7](https://www.prisma.io/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **Testing**:
  - Unit Testing: [Jest](https://jestjs.io/) with [React Testing Library](https://testing-library.com/react)
  - E2E Testing: [Cypress](https://www.cypress.io/)
- **Code Quality**:
  - [ESLint](https://eslint.org/) for linting
  - [Prettier](https://prettier.io/) for code formatting
  - [Husky](https://typicode.github.io/husky/) for git hooks
  - [lint-staged](https://github.com/okonet/lint-staged) for pre-commit checks

## Prerequisites

- Node.js 20 or higher
- npm or yarn
- PostgreSQL database (for Prisma)

## Getting Started

1. **Clone the repository**

```bash
git clone <repository-url>
cd ledgerly
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/ledgerly?schema=public"
```

4. **Set up the database**

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations (when ready)
npm run prisma:migrate
```

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

### Development

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

### Testing

- `npm test` - Run Jest unit tests
- `npm run test:watch` - Run Jest in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run cypress` - Open Cypress interactive test runner
- `npm run cypress:headless` - Run Cypress tests in headless mode
- `npm run e2e` - Start dev server and run Cypress interactively
- `npm run e2e:headless` - Start dev server and run Cypress headless

### Database (Prisma)

- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

## Project Structure

```
ledgerly/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utility functions and configurations
│   │   ├── utils.ts     # Utility functions
│   │   ├── prisma.ts    # Prisma client instance
│   │   └── pdf-generator.ts # PDF generation utilities
│   └── __tests__/       # Unit tests
├── prisma/
│   └── schema.prisma    # Prisma schema
├── cypress/
│   ├── e2e/            # E2E test specs
│   └── support/        # Cypress support files
├── .husky/             # Git hooks
└── public/             # Static assets
```

## Features

### PDF Generation

The app includes a PDF generation utility for creating invoices:

```typescript
import { generateInvoicePDF, downloadInvoicePDF } from '@/lib/pdf-generator'

const invoice = {
  number: 'INV-001',
  clientName: 'John Doe',
  clientEmail: 'john@example.com',
  amount: 1000,
  items: [
    {
      description: 'Service',
      quantity: 1,
      unitPrice: 1000,
      total: 1000,
    },
  ],
}

// Generate PDF document
const pdf = generateInvoicePDF(invoice)

// Download PDF
downloadInvoicePDF(invoice)
```

### Database Schema

The Prisma schema includes models for invoice management:

- `Invoice` - Main invoice entity
- `InvoiceItem` - Invoice line items
- `InvoiceStatus` - Enum for invoice states (DRAFT, SENT, PAID, OVERDUE, CANCELLED)

## Git Hooks

Pre-commit hooks are configured with Husky and lint-staged:

- Runs ESLint and auto-fixes issues
- Runs Jest tests for changed files
- Formats code with Prettier
- Only processes staged files for fast commits

## Code Quality

The project enforces code quality through:

- **TypeScript**: Strict type checking
- **ESLint**: Code linting with Next.js config
- **Prettier**: Consistent code formatting
- **Pre-commit hooks**: Automated checks before commits

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `npm test`
4. Run linting: `npm run lint`
5. Commit your changes (pre-commit hooks will run automatically)
6. Push and create a pull request

## License

See [LICENSE](LICENSE) file for details.
