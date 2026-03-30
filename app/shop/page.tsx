import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

export default function Shop() {
  return (
    <main className="min-h-screen text-white px-8 py-32">

      {/* Title */}
      <h1 className="text-4xl tracking-[0.3em] mb-16 text-center">
        SHOP
      </h1>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {products.map((product) => (
          <Link key={product.slug} href={`/shop/${product.slug}`}>
            <div className="group cursor-pointer text-center">

              <div className="overflow-hidden border border-white/10 bg-black/30">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={500}
                  height={600}
                  className="w-full h-[350px] object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-110"
                />
              </div>

              <p className="mt-4 tracking-widest">{product.name}</p>

            </div>
          </Link>
        ))}

      </div>

    </main>
  );
}