import Image from "next/image";
import Link from "next/link";

export default function Projet4() {
  return (
    <div className="w-full py-20 px-[70px]">
      <div className="flex flex-row gap-8 justify-start items-start">
        <div style={{ width: "601px" }}>
          <div
            style={{ width: "601px", height: "421px", position: "relative" }}
          >
            <Image src="/41.png" alt=" 1" layout="fill" objectFit="cover" />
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
              Dans cette alcôve feutrée, l’exotisme rencontre l’élégance Art
              Déco. Les murs, tendus d’un vert profond à motifs damassés,
              dialoguent avec le velours carmin d’une banquette enveloppante,
              sculptant un espace à la fois int...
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
                color: "#690004",
                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Kuwait
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-8">
          <div
            style={{ width: "281px", height: "421px", position: "relative" }}
          >
            <Image src="/42.png" alt=" 2" layout="fill" objectFit="cover" />
          </div>

          <div
            style={{ width: "318px", height: "421px", position: "relative" }}
          >
            <Image src="/43.png" alt=" 3" layout="fill" objectFit="cover" />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-24">
        <Link href="/pages/projets/projet-3">
          <Image src="/arrow-left.png" alt="Précédent" width={52} height={19} />
        </Link>

        <p className="text-sm font-light">(NOM DU PROJET SUIVANT)</p>

        <Link href="/pages/projets/projet-5">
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
