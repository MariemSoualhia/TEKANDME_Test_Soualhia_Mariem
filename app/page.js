"use client"; // important si tu es dans un composant client

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

export default function ProjectsPage() {
  const router = useRouter();
  const [fadeId, setFadeId] = useState(null);
  const projects = [
    {
      id: 1,
      src: "/projet1.png",
      title: "Projet 1",
      width: 235,
      height: 333,
      top: 264,
      left: 70,
      link: "pages/projets/projet-1",
    },
    {
      id: 2,
      src: "/projet2.png",
      title: "Projet 2",
      width: 253,
      height: 330,
      top: 165,
      left: 375,
      link: "pages/projets/projet-2",
    },
    {
      id: 3,
      src: "/projet3.png",
      title: "Projet 3",
      width: 239,
      height: 325,
      top: 264,
      left: 698,
      link: "pages/projets/projet-3",
    },
    {
      id: 4,
      src: "/projet4.png",
      title: "Projet 4",
      width: 363,
      height: 509,
      top: 165,
      left: 1007,
      link: "pages/projets/projet-4",
    },
    {
      id: 5,
      src: "/projet5.png",
      title: "Projet 5",
      width: 363,
      height: 484,
      top: 754,
      left: 70,
      link: "pages/projets/projet-5",
    },
    {
      id: 6,
      src: "/projet6.png",
      title: "Projet 6",
      width: 298,
      height: 322,
      top: 810,
      left: 503,
      link: "pages/projets/projet-6",
    },
    {
      id: 7,
      src: "/projet7.png",
      title: "Projet 7",
      width: 499,
      height: 454,
      top: 781,
      left: 871,
      link: "pages/projets/projet-7",
    },
  ];

  const handleClick = (project) => {
    setFadeId(project.id); // déclenche animation
    setTimeout(() => {
      router.push(project.link); // navigation après 300ms
    }, 300);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {projects.map((project) => (
        <div
          key={project.id}
          className={`absolute transition-opacity duration-300 ease-out cursor-pointer ${
            fadeId === project.id ? "opacity-0" : "opacity-100"
          }`}
          style={{
            top: `${project.top}px`,
            left: `${project.left}px`,
            width: `${project.width}px`,
            height: `${project.height}px`,
          }}
          onClick={() => handleClick(project)}
        >
          <Image
            src={project.src}
            alt={project.title}
            width={project.width}
            height={project.height}
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
