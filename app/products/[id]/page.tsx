import products from "@/data/products.json";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareButton from "./ShareButton";
import AnimatedSection from "@/app/components/AnimatedSection";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return {};
  return { title: `${product.name} | Neha Marketing Associates`, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <AnimatedSection type="fadeUp" className="text-sm text-gray-400 mb-6 flex gap-2 items-center flex-wrap">
        <Link href="/" className="hover:text-[#991B1E]">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#991B1E]">Products</Link>
        <span>/</span>
        <Link href={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-[#991B1E]">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-600">{product.name}</span>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
        {/* Image */}
        <AnimatedSection type="fadeLeft" className="bg-gray-50 rounded-2xl flex items-center justify-center p-10 border border-gray-100 min-h-72">
          <Image src={product.image} alt={product.name} width={320} height={260} className="object-contain max-h-64" />
        </AnimatedSection>

        {/* Details */}
        <AnimatedSection type="fadeRight">
          <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">{product.brand}</span>
          <h1 className="text-3xl font-extrabold text-[#232323] mt-1 mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{product.category}</span>
          </div>
          <p className="text-gray-500 text-sm mb-1">SKU: <span className="font-mono text-gray-700">{product.sku}</span></p>
          <p className="text-3xl font-extrabold text-[gray-900] my-4">{product.price}</p>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {product.tags.map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/contact" className="bg-[#991B1E] text-white font-bold px-6 py-3 rounded-full hover:bg-[gray-900] transition-colors">
              Enquire Now
            </Link>
            <ShareButton productName={product.name} />
          </div>
        </AnimatedSection>
      </div>

      {/* Specs */}
      <AnimatedSection type="fadeUp" className="mb-14">
        <h2 className="text-xl font-extrabold text-[#232323] mb-4">Specifications</h2>
        <div className="border border-gray-100 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {Object.entries(product.specs).map(([key, val], i) => (
                <tr key={key} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                  <td className="px-5 py-3 font-semibold text-gray-700 w-48">{key}</td>
                  <td className="px-5 py-3 text-gray-600">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* Related products */}
      {related.length > 0 && (
        <AnimatedSection type="fadeUp">
          <h2 className="text-xl font-extrabold text-[#232323] mb-6">Related Products</h2>
          <AnimatedSection
            type="scaleIn"
            stagger={0.1}
            childSelector=".related-card"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="related-card bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-4 flex flex-col items-center text-center gap-3">
                <Image src={p.image} alt={p.name} width={120} height={90} className="object-contain h-20" />
                <div>
                  <p className="text-xs text-[#991B1E] font-semibold">{p.brand}</p>
                  <p className="text-sm font-bold text-gray-800 line-clamp-2">{p.name}</p>
                  <p className="text-[gray-900] font-bold mt-1">{p.price}</p>
                </div>
              </Link>
            ))}
          </AnimatedSection>
        </AnimatedSection>
      )}
    </main>
  );
}
