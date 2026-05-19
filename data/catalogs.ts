export type CatalogPDF = {
  title: string;
  fileUrl: string;
};

export type DealerCatalog = {
  dealerName: string;
  logoUrl: string;
  pdfs: CatalogPDF[];
};

// Add PDF files to /public/catalogs/ and reference them here
const catalogs: DealerCatalog[] = [
  {
    dealerName: "Bharath Cutler Hammer (BCH)",
    logoUrl: "/partners/bch-logo.jpg", // replace with actual filename/extension present in public/partners/
    pdfs: [
      // Example — replace fileUrl with actual uploaded PDF paths under /public/catalogs/
      { title: "1111 BCH Contactors Catalogue 2024", fileUrl: "/catalogs/e-Prox-sensors_260519_150818.pdf" },
      { title: "2222 BCH Contactors Catalogue 2025", fileUrl: "/catalogs/Star-Delta-Timer-DQR-Plus-Catalogues (1)_260519_150931.pdf" },
    ],
  },
];

export default catalogs;
