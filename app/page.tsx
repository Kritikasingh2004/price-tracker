import { createClient } from "@/utils/supabase/server";
// import { getProducts } from "./actions";
import AddProductForm from "@/components/AddProductForm";
import ProductCard from "@/components/ProductCard";
import { TrendingDown, Shield, Bell, Rabbit, LucideIcon } from "lucide-react";
import AuthButton from "@/components/AuthButton";
import Image from "next/image";
import { User } from "@supabase/supabase-js";
import React from "react";

// --- Type Definitions ---
export interface Product {
  id: string;
  [key: string]: any;
}

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default async function Home(): Promise<React.ReactNode> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // const products: Product[] = user ? await getProducts() : [];

  const FEATURES: FeatureItem[] = [
    {
      icon: Rabbit,
      title: "Lightning Fast",
      description:
        "Delta extracts real-time data in seconds, handling complex dynamic content effortlessly.",
    },
    {
      icon: Shield,
      title: "Reliable Tracking",
      description:
        "Our advanced systems ensure consistent monitoring across major e-commerce platforms.",
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description:
        "Get notified immediately when a product hits your target price.",
    },
  ];

  return (
    // Updated background to a clean Slate/Cyan gradient
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] from-slate-50 via-white to-cyan-50/30">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/delta.png"
              alt="Delta Logo"
              width={600}
              height={200}
              className="h-10 w-auto"
              priority
            />
          </div>

          <AuthButton user={user as User | null} />
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          {/* Updated Badge: Cyan/Navy theme */}
          <div className="inline-flex items-center gap-2 bg-cyan-50 text-cyan-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 border border-cyan-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Introducing Delta: Smart Price Tracking
          </div>

          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Shop Smarter, <span className="text-cyan-600">Save Bigger.</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Stop overpaying. Delta monitors prices 24/7 and alerts you the
            moment a deal drops on your favorite items.
          </p>

          <AddProductForm user={user as User | null} />

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 mx-auto shadow-lg shadow-cyan-900/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      {/* {user && products.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-slate-900">
              Your Watchlist
            </h3>
            <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-md text-sm font-medium border border-slate-200">
              {products.length} {products.length === 1 ? "item" : "items"}{" "}
              tracking
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 items-start">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )} */}

      {/* Empty State */}
      {/* {user && products.length === 0 && (
        <section className="max-w-2xl mx-auto px-4 pb-20 text-center">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-slate-300 p-16">
            <TrendingDown className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Your watchlist is empty
            </h3>
            <p className="text-slate-500">
              Paste a product link above to start tracking your first item with
              Delta.
            </p>
          </div>
        </section>
      )} */}
    </main>
  );
}
