"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">

        <Link href="/" className="flex items-center">
          <Image
            src="/IMG_8806-removebg-preview.png"
            alt="Den of Thorns Logo"
            width={32}
            height={32}
            className="object-contain"
          />
        </Link>

        <ul className="flex gap-10 text-red-600 uppercase text-xs tracking-[0.25em]">
          <li>
            <Link href="/shop" className="hover:text-white transition duration-300">
              Shop
            </Link>
          </li>
          <li>
            <Link href="/future-drops" className="hover:text-white transition duration-300">
              Future Drops
            </Link>
          </li>
          <li>
            <Link href="/our-story" className="hover:text-white transition duration-300">
              Our Story
            </Link>
          </li>
          <li>
            <Link href="/social-media" className="hover:text-white transition duration-300">
              Social Media
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}