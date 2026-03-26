import Image from "next/image";

export default function Featured() {
  return (
    <section className="text-white px-8 py-20">

      <h2 className="text-center text-3xl tracking-[0.3em] mb-16">
        FEATURED DROPS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">

        <div className="group text-center">
          <div className="relative overflow-hidden border border-white/10 bg-black/30">
            <Image
              src="/hoodie.jpeg"
              alt="Hoodie"
              width={700}
              height={900}
              className="w-full h-[500px] object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <h3 className="mt-5 text-lg tracking-[0.15em]">
            Hoodie
          </h3>

          <p className="text-red-500 mt-1">$65</p>
        </div>

        <div className="group text-center">
          <div className="relative overflow-hidden border border-white/10 bg-black/30">
            <Image
              src="/beanie.jpeg"
              alt="Beanie"
              width={700}
              height={900}
              className="w-full h-[500px] object-cover scale-110 transition duration-500 group-hover:scale-115"
            />
          </div>

          <h3 className="mt-5 text-lg tracking-[0.15em]">
            Beanie
          </h3>

          <p className="text-red-500 mt-1">$35</p>
        </div>

      </div>
    </section>
  );
}