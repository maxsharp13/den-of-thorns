import Image from "next/image";
import { products } from "@/lib/products";

export default function ProductPage({ params }: any) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return <div className="text-white p-10">Product not found</div>;
  }

  return (
    <main className="min-h-screen text-white px-8 py-32 max-w-5xl mx-auto">

      <div className="grid md:grid-cols-2 gap-12">

        {/* Image */}
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={700}
          className="w-full object-cover"
        />

        {/* Info */}
        <div className="flex flex-col justify-center">

          <h1 className="text-3xl tracking-widest mb-4">
            {product.name}
          </h1>

          <p className="text-gray-400 mb-4 text-lg">
            ${product.price}
          </p>

          <p className="mb-6 text-gray-300">
            {product.description}
          </p>

          <button className="border border-red-600 text-red-600 px-10 py-3 uppercase tracking-[0.2em] text-sm hover:bg-red-600 hover:text-black transition duration-300">
            BUY NOW
          </button>

        </div>

      </div>

    </main>
  );
}