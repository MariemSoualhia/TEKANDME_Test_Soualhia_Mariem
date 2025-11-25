import Image from "next/image";
import Link from "next/link";

export default function Projet3() {
  return (
    <div className="w-full py-20 px-[70px]">
      <div className="flex flex-row gap-8 justify-start items-start">
        <div style={{ width: "601px" }}>
          <div
            style={{ width: "601px", height: "421px", position: "relative" }}
          >
            <Image
              src="/31.png"
              alt="Cuisine 1"
              layout="fill"
              objectFit="cover"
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
                color: "#201817",
                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Dans cet écrin aux proportions mesurées, la lumière glisse sur les
              parois de bronze patiné, révélant un miroitement chaud et
              envoutant. Le soubassement en travertin rainuré, d’une stricte
              volupté, apporte une densité naturelle à la..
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

                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Singapour
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-8">
          <div
            style={{ width: "281px", height: "421px", position: "relative" }}
          >
            <Image
              src="/32.png"
              alt="Cuisine 2"
              layout="fill"
              objectFit="cover"
            />
          </div>

          <div
            style={{ width: "318px", height: "421px", position: "relative" }}
          >
            <Image
              src="/33.png"
              alt="Cuisine 3"
              layout="fill"
              objectFit="cover"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-24">
        <Link href="/pages/projets/projet-2">
          <Image src="/arrow-left.png" alt="Précédent" width={52} height={19} />
        </Link>

        <p className="text-sm font-light">(NOM DU PROJET SUIVANT)</p>

        <Link href="/pages/projets/projet-4">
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
