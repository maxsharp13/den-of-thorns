import Image from "next/image";

const futureDrops = [
  {
    name: "Puffer Jacket",
    image: "/puffer.jpeg",
  },
  {
    name: "Future Drop",
    image: "/future-drop.jpeg",
  },
  {
    name: "Alternate Logo Piece",
    image: "/alt-logo.jpeg",
  },
];

export default function FutureDrops() {
  return (
    <main className="min-h-screen text-white px-8 py-32">

      <h1 className="text-4xl tracking-[0.3em] mb-16 text-center">
        FUTURE DROPS
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">

        {futureDrops.map((item) => (
          <div key={item.name} className="group text-center">

            <div className="relative overflow-hidden border border-white/10 bg-black/30">
              <Image
                src={item.image}
                alt={item.name}
                width={600}
                height={800}
                className="w-full h-[400px] object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            </div>

            <h2 className="mt-4 text-base tracking-[0.15em]">
              {item.name}
            </h2>

            <p className="text-red-500 mt-1 text-xs tracking-widest">
              COMING SOON
            </p>

          </div>
        ))}

      </div>

    </main>
  );
}