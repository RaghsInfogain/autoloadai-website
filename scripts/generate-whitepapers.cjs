/**
 * Generate downloadable whitepaper PDFs for the Resources section.
 * Run: node scripts/generate-whitepapers.cjs
 *
 * For "The State of Performance Testing 2026", the PDF is generated from the
 * Word document (Resources/WhitePapers/WP01_*.docx) if LibreOffice is available,
 * so View and Download show the same content.
 */
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const OUT_DIR = path.join(__dirname, '..', 'public', 'whitepapers');
const DOCX_2026 = path.join(__dirname, '..', 'Resources', 'WhitePapers', 'WP01_The State of Performance Testing in 2026.docx');
const PDF_2026 = path.join(OUT_DIR, 'state-of-performance-testing-2026.pdf');

function convertDocxToPdf() {
  if (!fs.existsSync(DOCX_2026)) {
    console.warn('Docx not found:', DOCX_2026, '- skipping docx→PDF conversion');
    return false;
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outDir = OUT_DIR.replace(/\\/g, '/');
  const docxPath = DOCX_2026.replace(/\\/g, '/');
  const commands = [
    `soffice --headless --convert-to pdf --outdir "${outDir}" "${docxPath}"`,
    `"/Applications/LibreOffice.app/Contents/MacOS/soffice" --headless --convert-to pdf --outdir "${outDir}" "${docxPath}"`,
  ];
  for (const cmd of commands) {
    try {
      execSync(cmd, { stdio: 'pipe', maxBuffer: 10 * 1024 * 1024 });
      break;
    } catch (e) {
      continue;
    }
  }
  const convertedName = path.join(OUT_DIR, 'WP01_The State of Performance Testing in 2026.pdf');
  if (fs.existsSync(convertedName)) {
    if (fs.existsSync(PDF_2026)) fs.unlinkSync(PDF_2026);
    fs.renameSync(convertedName, PDF_2026);
    console.log('Created from .docx:', PDF_2026);
    return true;
  }
  console.warn('LibreOffice not available or conversion failed. Run: npm run generate:whitepapers after installing LibreOffice, or export PDF from Word and save as public/whitepapers/state-of-performance-testing-2026.pdf');
  return false;
}

const whitepapers = [
  {
    filename: 'state-of-performance-testing-2026.pdf',
    title: 'The State of Performance Testing 2026',
    subtitle: 'AutoloadAI Industry Report',
    description: 'Comprehensive analysis of performance testing trends, challenges, and best practices from 500+ enterprise respondents.',
    bullets: [
      'Key trends in performance testing adoption',
      'Challenges and bottlenecks organizations face',
      'Best practices from leading enterprises',
      'Impact of AI and automation',
      'Recommendations for 2026',
    ],
    skipIfPdfExists: true,
  },
  {
    filename: 'performance-testing-cicd-pipelines.pdf',
    title: 'Performance Testing in CI/CD Pipelines',
    subtitle: 'AutoloadAI White Paper',
    description: 'Best practices for integrating performance testing into continuous delivery workflows.',
    bullets: [
      'Integrate performance tests into your pipeline',
      'Shift-left performance validation',
      'Automated gates and quality checks',
      'Environment parity and test data',
      'Reporting and trend analysis',
    ],
  },
  {
    filename: 'banking-performance-testing-compliance.pdf',
    title: 'Banking Performance Testing: Compliance & Best Practices',
    subtitle: 'AutoloadAI White Paper',
    description: 'Industry-specific guide to performance testing in regulated financial environments.',
    bullets: [
      'Regulatory requirements and compliance',
      'Load testing for core banking systems',
      'Peak transaction and stress scenarios',
      'Security and data handling in tests',
      'Audit trails and reporting',
    ],
  },
  {
    filename: 'genai-performance-testing-guide.pdf',
    title: 'GenAI in Performance Testing: A Practical Guide',
    subtitle: 'AutoloadAI White Paper',
    description: 'How artificial intelligence is transforming script generation, analysis, and optimization in performance testing.',
    bullets: [
      'AI-driven script generation and maintenance',
      'Intelligent analysis and anomaly detection',
      'Optimization and tuning recommendations',
      'Practical implementation steps',
      'Case studies and outcomes',
    ],
  },
  {
    filename: 'performance-testing-microservices.pdf',
    title: 'Performance Testing for Microservices',
    subtitle: 'AutoloadAI Guide',
    description: 'Step-by-step guide to testing distributed systems, service meshes, and containerized applications.',
    bullets: [
      'Testing distributed systems and service meshes',
      'Containerized and Kubernetes workloads',
      'End-to-end and contract testing',
      'Load and resilience patterns',
      'Tools and automation',
    ],
  },
  {
    filename: 'api-performance-testing-handbook.pdf',
    title: 'API Performance Testing Handbook',
    subtitle: 'AutoloadAI Guide',
    description: 'Complete guide to testing REST, GraphQL, and gRPC APIs for performance and reliability.',
    bullets: [
      'REST, GraphQL, and gRPC testing approaches',
      'Throughput, latency, and error rate metrics',
      'Test design and data management',
      'CI/CD integration for APIs',
      'Best practices and anti-patterns',
    ],
  },
  {
    filename: 'performance-audit-template.pdf',
    title: 'Performance Audit Template',
    subtitle: 'AutoloadAI Tool',
    description: 'Downloadable template for conducting comprehensive performance audits of your applications.',
    bullets: [
      'Scope and objectives checklist',
      'Environment and tooling assessment',
      'Baseline and benchmark criteria',
      'Findings and recommendations template',
      'Follow-up and review schedule',
    ],
  },
];

async function createWhitepaper(doc) {
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.addPage([595, 842]); // A4
  const { width, height } = page.getSize();
  let y = height - 80;

  return { page, font, fontBold, width, height, y };
}

function addTitle(page, fontBold, text, size, x, y) {
  page.drawText(text, { x, y, size, font: fontBold, color: rgb(0.145, 0.388, 0.922) });
  return y - size - 4;
}

function addText(page, font, text, size, x, y, maxWidth = 495) {
  page.drawText(text, { x, y, size, font, color: rgb(0.2, 0.2, 0.2), maxWidth });
  return y - size - 6;
}

async function generateOne({ filename, title, subtitle, description, bullets }) {
  const doc = await PDFDocument.create();
  const { page, font, fontBold, width, height } = await createWhitepaper(doc);
  let y = height - 80;

  y = addTitle(page, fontBold, title, 18, 50, y);
  y = addTitle(page, fontBold, subtitle, 12, 50, y) - 16;
  y = addText(page, font, description, 11, 50, y, 495) - 12;

  page.drawText('Key topics:', { x: 50, y, size: 11, font: fontBold, color: rgb(0.145, 0.388, 0.922) });
  y -= 14;

  for (const bullet of bullets) {
    page.drawText(`• ${bullet}`, { x: 50, y, size: 10, font, color: rgb(0.2, 0.2, 0.2), maxWidth: 495 });
    y -= 14;
  }

  page.drawText('— AutoloadAI', { x: 50, y: 50, size: 9, font, color: rgb(0.4, 0.4, 0.4) });

  const pdfBytes = await doc.save();
  const outPath = path.join(OUT_DIR, filename);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(outPath, pdfBytes);
  console.log('Created:', outPath);
}

async function main() {
  convertDocxToPdf();
  for (const wp of whitepapers) {
    if (wp.skipIfPdfExists && wp.filename === 'state-of-performance-testing-2026.pdf' && fs.existsSync(path.join(OUT_DIR, wp.filename))) {
      continue;
    }
    await generateOne(wp);
  }
  console.log('Done. Whitepapers are in public/whitepapers/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


