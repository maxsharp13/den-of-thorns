import Image from "next/image";

const products = [
  {
    name: "Beanie",
    price: "$35",
    image: "/beanie.jpeg",
    fit: "cover",
    zoom: true,
  },
  {
    name: "Shirts",
    price: "$40",
    image: "/shirt.jpeg",
    fit: "cover",
    zoom: false,
  },
  {
    name: "Hoodie",
    price: "$65",
    image: "/hoodie.jpeg",
    fit: "cover",
    zoom: false,
  },
];

export default function Shop() {
  return (
    <main className="min-h-screen text-white px-8 py-32">
      <h1 className="text-4xl tracking-[0.3em] mb-16 text-center">SHOP</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {products.map((product) => (
          <div key={product.name} className="group">
            <div className="relative overflow-hidden border border-white/10 bg-black/30">
              <Image
                src={product.image}
                alt={product.name}
                width={700}
                height={900}
                className={`w-full h-[500px] transition duration-500 group-hover:scale-105 ${
                  product.fit === "contain"
                    ? "object-contain bg-black"
                    : "object-cover object-center"
                } ${product.zoom ? "scale-110 group-hover:scale-115" : ""}`}
              />
            </div>

            <div className="pt-5 text-center">
              <h2 className="text-xl tracking-[0.15em] mb-2">
                {product.name}
              </h2>
              <p className="text-red-500">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}