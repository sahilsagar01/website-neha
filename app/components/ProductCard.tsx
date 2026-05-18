"use client";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/app/components/Toast";

type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  image: string;
  inStock: boolean;
};

export default function ProductCard({ product }: { product: Product }) {
  const { showToast } = useToast();

  function handleShare() {
    const url = `${window.location.origin}/products/${product.id}`;
    if (navigator.share) {
      navigator.share({ title: product.name, url }).catch(() =>
        showToast("Could not open share dialog.", "error")
      );
    } else {
      navigator.clipboard.writeText(url)
        .then(() => showToast("Product link copied to clipboard!", "success"))
        .catch(() => showToast("Could not copy link.", "error"));
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden group">
      <Link href={`/products/${product.id}`} className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
        <Image src={product.image} alt={product.name} width={200} height={160} className="object-contain p-4 group-hover:scale-105 transition-transform" />
        {!product.inStock && (
          <span className="absolute top-2 right-2 bg-red-100 text-red-600 text-xs font-semibold px-2 py-0.5 rounded-full">Out of Stock</span>
        )}
        {product.inStock && (
          <span className="absolute top-2 right-2 bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">In Stock</span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-[#991B1E] font-semibold uppercase tracking-wide mb-1">{product.brand}</span>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-gray-800 text-sm leading-snug hover:text-[#991B1E] transition-colors line-clamp-2">{product.name}</h3>
        </Link>
        <span className="text-xs text-gray-400 mt-1">{product.category}</span>

        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-[gray-900] font-bold text-base">{product.price}</span>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              title="Share product link"
              className="text-gray-400 hover:text-[#991B1E] transition-colors p-1.5 rounded-lg hover:bg-gray-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
            <Link href={`/products/${product.id}`} className="bg-[#991B1E] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[gray-900] transition-colors">
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
