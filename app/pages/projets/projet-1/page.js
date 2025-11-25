import Image from "next/image";
import Link from "next/link";

export default function Projet1() {
  return (
    <div className="w-full py-20 px-[70px]">
      <div className="flex flex-row gap-8 justify-start items-start">
        <div style={{ width: "601px" }}>
          <div
            style={{ width: "601px", height: "421px", position: "relative" }}
          >
            <Image
              src="/M&FKitchen.png"
              alt="1"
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

                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              La composition, rigoureusement géométrique, articule la cuisine et
              la salle à manger autour d’un noyau sculptural de menuiserie : un
              filtre habité de niches, d’étagères et de vides soigneusement
              cadencés. Le chêne, au grain mat et velouté...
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
                color: "#817379",
                leadingTrim: "NONE",
                letterSpacing: "0%",
              }}
            >
              Nice
            </p>
          </div>
        </div>
        <div className="flex flex-row gap-8">
          <div
            style={{ width: "281px", height: "421px", position: "relative" }}
          >
            <Image
              src="/M&FKitchen2.png"
              alt="2"
              layout="fill"
              objectFit="cover"
            />
          </div>

          <div
            style={{ width: "318px", height: "421px", position: "relative" }}
          >
            <Image
              src="/M&FKitchen3.png"
              alt="3"
              layout="fill"
              objectFit="cover"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-24">
        <Link href="/">
          <Image src="/arrow-left.png" alt="Précédent" width={52} height={19} />
        </Link>

        <p className="text-sm font-light">(NOM DU PROJET SUIVANT)</p>

        <Link href="/pages/projets/projet-2">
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
