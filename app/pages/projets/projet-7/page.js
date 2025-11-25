import Image from "next/image";
import Link from "next/link";

export default function Projet7() {
  return (
    <div className="w-full py-20 px-[70px]">
      <div className="flex flex-row gap-8 justify-start items-start">
        <div style={{ width: "601px" }}>
          <div
            style={{ width: "601px", height: "421px", position: "relative" }}
          >
            <Image
              src="/71.png"
              alt="1"
              layout="fill"
              objectFit="cover"
              style={{ objectPosition: "left" }}
            />
          </div>

          <div style={{ marginTop: "20px", width: "445px" }}>
            <p
              style={{
                fontFamily: "Helvetica Neue",
                fontWeight: 300,
                fontStyle: "Light",
                fontSize: "12px",
                lineHeight: "15px",
                marginBottom: "20px",

                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Le mobilier, conçu sur mesure, conjugue bois chaud et tissus
              clairs tendus, dans une harmonie subtile de matières tactiles. Le
              luminaire sculptural, fluide et organique, dessine dans l’espace
              un mouvement...
              <span className="underline cursor-pointer"> Lire plus +</span>
            </p>

            <p
              style={{
                fontFamily: "PP Eiko Italic",
                fontWeight: 300,
                fontStyle: "Light",
                fontSize: "12px",
                lineHeight: "15px",
                textTransform: "capitalize",
                color: "#9A7158",
                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Monaco
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-8">
          <div
            style={{ width: "281px", height: "421px", position: "relative" }}
          >
            <Image src="/72.png" alt="2" layout="fill" objectFit="cover" />
          </div>

          <div
            style={{ width: "318px", height: "421px", position: "relative" }}
          >
            <Image
              src="/73.png"
              alt="3"
              layout="fill"
              objectFit="cover"
              style={{ objectPosition: "centre" }}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-24">
        <Link href="/pages/projets/projet-6">
          <Image src="/arrow-left.png" alt="Précédent" width={52} height={19} />
        </Link>

        <p className="text-sm font-light">(NOM DU PROJET SUIVANT)</p>

        <Link href="../../pages/univers">
          <Image
            src="/arrow-right.png"
            alt="Suivant"
            width={52}
            height={19}
            className="cursor-pointer"
          />
        </Link>
      </div>
    </div>
  );
}
