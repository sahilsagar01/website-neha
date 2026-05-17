"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import products from "@/data/products.json";
import ProductCard from "../components/ProductCard";

gsap.registerPlugin(ScrollTrigger);

const allCategories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  // Header entrance
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" });
    }, el);
    return () => ctx.revert();
  }, []);

  // Animate grid cards whenever filtered changes
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".product-card-wrap"),
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.07, ease: "power3.out" }
      );
    }, el);
    return () => ctx.revert();
  }, [filtered]);

  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <div ref={headerRef} className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Our Catalogue</span>
          <h1 className="text-4xl font-extrabold mt-2">Products</h1>
          <p className="text-gray-300 mt-2">Browse our range of industrial electrical products from top brands.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name, brand or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 border border-gray-200 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82] shadow-sm"
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                activeCategory === cat
                  ? "bg-[#0B9E82] text-white border-[#0B9E82]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#0B9E82] hover:text-[#0B9E82]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-6">{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</p>

        {filtered.length > 0 ? (
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="product-card-wrap">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-semibold">No products found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        )}
      </section>
    </main>
  );
}
