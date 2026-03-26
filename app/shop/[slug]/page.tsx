import Image from "next/image";

const products: any = {
  beanie: {
    name: "Beanie",
    price: 25,
    image: "/beanie.jpeg",
  },
  hoodie: {
    name: "Hoodie",
    price: 60,
    image: "/hoodie.jpeg",
  },
  shirt: {
    name: "Shirt",
    price: 35,
    image: "/shirt.jpeg",
  },
};

export default function ProductPage({ params }: any) {
  const product = products[params.slug];

  if (!product) {
    return <div className="text-white p-10">Product not found</div>;
  }

  return (
    <main className="min-h-screen text-white px-8 py-32 max-w-5xl mx-auto">

      <div className="grid md:grid-cols-2 gap-12">

        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={700}
            className="w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">

          <h1 className="text-3xl tracking-widest mb-4">
            {product.name}
          </h1>

          <p className="text-gray-400 mb-6 text-lg">
            ${product.price}
          </p>

          <button className="border border-red-600 text-red-600 px-10 py-3 uppercase tracking-[0.2em] text-sm hover:bg-red-600 hover:text-black transition duration-300">
            BUY NOW
          </button>

        </div>

      </div>

    </main>
  );
}