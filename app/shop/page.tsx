import Image from "next/image";
import Link from "next/link";

export default function Shop() {
  return (
    <main className="min-h-screen text-white px-8 py-32">

      <h1 className="text-4xl tracking-[0.3em] mb-16 text-center">
        SHOP
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <Link href="/shop/beanie">
          <div className="group cursor-pointer text-center">
            <div className="overflow-hidden border border-white/10 bg-black/30">
              <Image
                src="/beanie.jpeg"
                alt="Beanie"
                width={500}
                height={600}
                className="w-full h-[350px] object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 tracking-widest">Beanie</p>
          </div>
        </Link>

        <Link href="/shop/hoodie">
          <div className="group cursor-pointer text-center">
            <div className="overflow-hidden border border-white/10 bg-black/30">
              <Image
                src="/hoodie.jpeg"
                alt="Hoodie"
                width={500}
                height={600}
                className="w-full h-[350px] object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 tracking-widest">Hoodie</p>
          </div>
        </Link>

        <Link href="/shop/shirt">
          <div className="group cursor-pointer text-center">
            <div className="overflow-hidden border border-white/10 bg-black/30">
              <Image
                src="/shirt.jpeg"
                alt="Shirt"
                width={500}
                height={600}
                className="w-full h-[350px] object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 tracking-widest">Shirt</p>
          </div>
        </Link>

      </div>

    </main>
  );
}