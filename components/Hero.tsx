import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-white text-center px-6">
      <div className="mb-5">
        <Image
          src="/IMG_8806-removebg-preview.png"
          alt="Den of Thorns Logo"
          width={50}
          height={50}
          className="mx-auto object-contain"
        />
      </div>

      <h1 className="gothic-title text-5xl md:text-6xl mb-4 text-white-600">
        Den of Thorns
      </h1>

      <p className="italic text-gray-400 mb-8 tracking-widest text-sm">
        Born From Pressure
      </p>

      <button className="border border-red-600 text-red-600 px-10 py-3 uppercase tracking-[0.3em] text-xs hover:bg-red-600 hover:text-black transition duration-300 mb-12">
        SHOP DROP
      </button>

      <div className="w-full max-w-5xl">
        <Image
          src="/mainpage.jpeg"
          alt="Main collection"
          width={1200}
          height={700}
          className="object-cover w-full h-auto rounded-sm"
          priority
        />
      </div>
    </section>
  );
}