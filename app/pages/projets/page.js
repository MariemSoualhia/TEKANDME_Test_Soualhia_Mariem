"use client";
import Image from "next/image";
import Link from "next/link";

const projets = [
  {
    slug: "projet-1",
    title: "Projet 1",
    image: "/images/projet1.jpg",
  },
  {
    slug: "projet-2",
    title: "Projet 2",
    image: "/images/projet2.jpg",
  },
  // mets les 7 projets ici…
];

export default function Projets() {
  return (
    <div className="px-12 py-20">
      <h1 className="text-4xl font-semibold mb-12">Mes Projets</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {projets.map((p) => (
          <Link
            key={p.slug}
            href={`/projets/${p.slug}`}
            className="group cursor-pointer"
          >
            <div className="overflow-hidden rounded-xl shadow-lg">
              <Image
                src={p.image}
                width={500}
                height={350}
                alt={p.title}
                className="group-hover:scale-110 transition"
              />
            </div>
            <h2 className="text-xl mt-4">{p.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
