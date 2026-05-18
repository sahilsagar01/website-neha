export type CatalogPDF = {
  title: string;
  fileUrl: string;
};

export type DealerCatalog = {
  dealerName: string;
  pdfs: CatalogPDF[];
};

// Add PDF files to /public/catalogs/ and reference them here
const catalogs: DealerCatalog[] = [
  {
    dealerName: "Bharath Cutler Hammer (BCH)",
    pdfs: [
      // Example — replace fileUrl with actual uploaded PDF paths under /public/catalogs/
      // { title: "BCH Contactors Catalogue 2024", fileUrl: "/catalogs/bch-contactors-2024.pdf" },
    ],
  },
];

export default catalogs;
