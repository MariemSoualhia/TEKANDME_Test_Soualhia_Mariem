import Image from "next/image";

export default function HeroUnivers() {
  return (
    <div className="w-full relative">
      <div className="relative w-full overflow-hidden">
        <div className="hidden md:block relative w-full h-[900px]">
          <Image
            src="/hero-univers.jpg"
            alt="Univers"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/30"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
            <p
              className="text-center"
              style={{
                width: "683px",
                height: "30px",
                left: "379px",

                opacity: 1,

                fontFamily: "PP Eiko",
                fontWeight: 500,
                fontStyle: "Medium",
                fontSize: "20px",
                lineHeight: "30px",
                textTransform: "uppercase",
                leadingTrim: "NONE",
                letterSpacing: "0%",
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              Une alliance entre tradition et excellence artisanale
            </p>

            <p
              className="mt-3"
              style={{
                width: "49px",
                height: "12px",
                left: "696px",

                opacity: 1,

                fontFamily: "PP Eiko",
                fontWeight: 300,
                fontSize: "16px",
              }}
            >
              L’univers
            </p>
          </div>

          <div className="absolute left-[5%] w-[90%] border-b border-white bottom-[90px]" />

          <p
            className="absolute text-white"
            style={{
              bottom: "60px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "PP Eiko",
              fontWeight: 500,
              fontStyle: "Medium",
              fontSize: "15px",
              lineHeight: "15px",
              textTransform: "uppercase",

              leadingTrim: "NONE",

              letterSpacing: "0%",
              textAlign: "right",
            }}
          >
            Scroll Down
          </p>
        </div>

        <div className="block md:hidden relative w-full h-[956px]">
          <Image
            src="/hero-univers.jpg"
            alt="Univers Mobile"
            fill
            className="object-cover"
            style={{ objectPosition: "right" }}
          />

          <div className="absolute inset-0 bg-black/30"></div>

          {/* Texte mobile centré */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-white">
            <p
              className="text-center"
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 500,
                fontSize: "20px",
                lineHeight: "30px",
                textTransform: "uppercase",

                fontStyle: "Medium",

                leadingTrim: "NONE",

                letterSpacing: "0%",
                textAlign: "center",
              }}
            >
              Une alliance entre tradition et excellence artisanale
            </p>

            <p
              className="mt-3"
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 300,
                fontSize: "15px",
                fontStyle: "Light",

                leadingTrim: "NONE",
                lineHeight: "12px",
                letterSpacing: "0%",
              }}
            >
              L’univers
            </p>
          </div>

          <div className="absolute left-[5%] w-[90%] border-b border-white bottom-[70px]" />

          <p
            className="absolute text-white"
            style={{
              bottom: "40px",
              left: "50%",
              transform: "translateX(-50%)",
              fontFamily: "PP Eiko",
              fontWeight: 500,
              fontSize: "10px",
              lineHeight: "15px",
              textTransform: "uppercase",

              fontStyle: "Medium",

              leadingTrim: "NONE",

              letterSpacing: "0%",
              textAlign: "right",
            }}
          >
            Scroll Down
          </p>
        </div>
      </div>

      <div className="relative w-full mt-16">
        <div className="hidden md:flex w-full px-20 gap-12">
          <div
            className="w-[407px]"
            style={{
              width: "407px",
              height: "186px",

              left: "70px",

              angle: "0 deg",
              opacity: 1,

              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",

              fontStyle: "Light",

              leadingTrim: "NONE",

              letterSpacing: "0%",
            }}
          >
            Exquisse est un atelier de design d'intérieur et de création
            artisanale, basé sur Monaco. Créé et établi par Florent Boiselle,
            cet atelier est spécialisé dans le design international de projets
            exclusifs résidentiels et d'hôtellerie haut de gamme.
            <br />
            <br />
            Installés entre Cannes et Monaco, les designers d'espace Arnaud et
            Elena façonnent des intérieurs sur mesure, pensés comme des lieux de
            vie d’exception, porteurs d’émotion et d’intention.
          </div>

          <div className="flex flex-row gap-6">
            <div
              style={{
                width: "403",
                height: "591px",

                left: "508px",
                angle: "0 deg",
                opacity: 1,
              }}
            >
              <p
                style={{
                  fontFamily: "Helvetica Now Display",
                  fontWeight: 300,
                  fontSize: "14px",
                  width: 15,
                  height: "20px",

                  left: "508px",
                  angle: "0 deg",
                  opacity: 1,
                }}
              >
                01
              </p>

              <div className="w-[403px] h-[591px] relative">
                <Image
                  src="/univers2.jpg"
                  alt="Image 1"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div
              style={{
                width: "403",
                height: "591px",

                left: "508px",
                angle: "0 deg",
                opacity: 1,
              }}
            >
              <p
                style={{
                  fontFamily: "Helvetica Now Display",
                  fontWeight: 300,
                  fontSize: "14px",
                  width: 15,
                  height: "20px",

                  left: "508px",
                  angle: "0 deg",
                  opacity: 1,
                }}
              >
                02
              </p>

              <div className="w-[403px] h-[311px] relative">
                <Image
                  src="/univers3.jpg"
                  alt="Image 2"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden flex flex-col w-full px-[30px]">
          <div
            className="mt-8  mx-auto"
            style={{
              width: "380px",
              height: "200px",

              left: "30px",
              angle: "0 deg",
              opacity: 1,

              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "16px",
              lineHeight: "20px",

              fontStyle: "Light",

              leadingTrim: "NONE",

              letterSpacing: "0%",
            }}
          >
            Exquisse est un atelier de design d'intérieur et de création
            artisanale, basé sur Monaco. Créé et établi par Florent Boiselle,
            cet atelier est spécialisé dans le design international de projets
            exclusifs résidentiels et d'hôtellerie haut de gamme.
            <br />
            <br />
            Installés entre Cannes et Monaco, les designers d'espace Arnaud et
            Elena façonnent des intérieurs sur mesure, pensés comme des lieux de
            vie d’exception, porteurs d’émotion et d’intention.
          </div>

          <div
            className="mt-8  mx-auto"
            style={{
              width: "380",
              height: "621",
              top: "1256px",
              left: "30px",
              angle: "0 deg",
              opacity: 1,
            }}
          >
            <p
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              01
            </p>

            <div
              className="relative"
              style={{
                width: "380px",
                height: "621px",
              }}
            >
              <Image
                src="/univers2.jpg"
                alt="Image 1 mobile"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-8 mx-auto relative" style={{ width: "380px" }}>
            <div
              className="relative"
              style={{
                width: "380px",
                height: "341px",
              }}
            >
              <Image
                src="/univers3.jpg"
                alt="Image 2 mobile"
                fill
                className="object-cover"
              />
            </div>

            <p
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
              className="absolute -bottom-6 right-0"
            >
              02
            </p>
          </div>
        </div>
      </div>

      <div className="relative w-full mt-16 flex flex-col md:flex-row gap-4 md:gap-8 items-start px-4 md:px-20">
        <div className="hidden md:flex w-full gap-12">
          <div
            className="relative w-[438px] h-[525px]"
            style={{
              width: "438px",
              height: "525px",

              angle: "0 deg",
              opacity: 1,
            }}
          >
            <p
              className="absolute -top-5 left-0"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              03
            </p>
            <Image
              src="/univers4.jpg"
              alt="Projet Exquisse 1"
              fill
              className="object-cover"
            />
          </div>

          <div
            className="w-[323px]"
            style={{
              width: "323px",
              height: "120",
              left: "578px",

              angle: "0 deg",
              opacity: 1,

              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",

              fontStyle: "Light",

              leadingTrim: "NONE",

              letterSpacing: "0%",
            }}
          >
            Chaque projet Exquisse est une histoire sur mesure et conçu en
            fonction de celui qui la raconte. Nous ne travaillons ni à partir
            d’un style figé, ni d’un catalogue : nous partons de vous. De votre
            manière d’habiter, de vos émotions, de votre vision.
          </div>

          <div
            className="relative w-[403px] h-[287px]"
            style={{
              width: "403px",
              height: "287",
            }}
          >
            <p
              className="absolute -top-5 left-0"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              04
            </p>
            <Image
              src="/univers5.jpg"
              alt="Projet Exquisse 2"
              fill
              className="object-cover"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 40% 100%, 0 90%)",
              }}
            />
          </div>
        </div>

        <div className="md:hidden flex flex-col w-full">
          <div
            className="mx-auto mt-8"
            style={{
              width: "379px",
              height: "100px",
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "16px",
              lineHeight: "20px",
            }}
          >
            Chaque projet Exquisse est une histoire sur mesure et conçu en
            fonction de celui qui la raconte. Nous ne travaillons ni à partir
            d’un style figé, ni d’un catalogue : nous partons de vous. De votre
            manière d’habiter, de vos émotions, de votre vision.
          </div>

          <div
            className="relative mx-auto mt-4"
            style={{
              width: "441px",
              height: "525px",
            }}
          >
            <Image
              src="/univers4.jpg"
              alt="Projet Exquisse 1 mobile"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative mx-auto mt-8" style={{ width: "380px" }}>
            <p
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              04
            </p>

            <div
              className="relative"
              style={{
                width: "380px",
                height: "744px",
              }}
            >
              <Image
                src="/univers5.jpg"
                alt="Projet Exquisse 2 mobile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full mt-16 flex flex-col md:flex-row gap-4 md:gap-8 items-start px-4 md:px-20">
        <div className="hidden md:flex w-full gap-8">
          <div
            className="w-[343px]"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",
            }}
          >
            Notre expertise associe le regard du designer, la main de l’artisan,
            la rigueur de l’architecte et la finesse du détail. Tous les
            éléments sont dessinés et fabriqués en interne, dans notre atelier
            issu de la Menuiserie Rossi, maison monégasque de référence depuis
            1936.
          </div>

          <div className="relative w-[403px] h-[591px]">
            <p
              className="absolute -top-5 left-0"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              05
            </p>
            <Image
              src="/univers6.jpg"
              alt="Expertise Exquisse 2"
              fill
              className="object-cover"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 40% 100%, 0 90%)",
              }}
            />
          </div>

          <div className="relative w-[403px] h-[311px]">
            <p
              className="absolute -top-5 left-0"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              06
            </p>
            <Image
              src="/univers7.jpg"
              alt="Expertise Exquisse 1"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:hidden flex flex-col w-full">
          <div
            className="mx-auto mt-8"
            style={{
              width: "380px",
              height: "100px",
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",
            }}
          >
            Notre expertise associe le regard du designer, la main de l’artisan,
            la rigueur de l’architecte et la finesse du détail. Tous les
            éléments sont dessinés et fabriqués en interne, dans notre atelier
            issu de la Menuiserie Rossi, maison monégasque de référence depuis
            1936.
          </div>

          <div
            className="mx-auto mt-4"
            style={{ width: "380px", height: "478px" }}
          >
            <div className="relative w-full h-full">
              <Image
                src="/univers7.jpg"
                alt="Expertise Exquisse 1 mobile"
                fill
                className="object-cover"
              />
            </div>

            <div className="flex justify-end mt-1">
              <p
                style={{
                  fontFamily: "Helvetica Now Display",
                  fontWeight: 300,
                  fontSize: "14px",
                }}
              >
                05
              </p>
            </div>
          </div>

          <div
            className="relative mx-auto mt-8 w-full"
            style={{
              width: "100%",
              height: "591px",
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 40% 100%, 0 90%)",
            }}
          >
            <Image
              src="/univers6.jpg"
              alt="Expertise Exquisse 2 mobile"
              fill
              className="object-cover"
            />

            <p
              className="absolute bottom-0 right-0 mb-2 mr-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            ></p>
          </div>
        </div>
      </div>

      <div className="relative w-full mt-16">
        <div className="hidden md:flex flex-col items-center px-20 text-center">
          <p
            style={{
              fontFamily: "PP Eiko",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "30px",
              textTransform: "uppercase",
            }}
          >
            Une Approche Humaine
          </p>

          <p
            style={{
              fontFamily: "PP Eiko Italic",
              fontWeight: 300,
              fontSize: "12px",
              lineHeight: "12px",
              fontStyle: "italic",
              marginTop: "20px",
            }}
          >
            L’émotion au cœur de la création
          </p>

          <p
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",
              marginTop: "20px",
              maxWidth: "694px",
              textAlign: "center",
            }}
          >
            Chez Exquisse, nous croyons que chaque espace doit raconter une
            histoire : nous intégrons votre vécu dans notre processus de
            création pour donner naissance à un lieu unique et subtilement
            intrinsèque à vous-même.
          </p>
        </div>

        <div className="md:hidden flex flex-col items-center px-4 text-center">
          <p
            style={{
              fontFamily: "PP Eiko",
              fontWeight: 500,
              fontSize: "20px",
              lineHeight: "30px",
              textTransform: "uppercase",
            }}
          >
            Une Approche Humaine
          </p>

          <p
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "16px",
              lineHeight: "20px",
              marginTop: "20px",
              maxWidth: "375px",
              textAlign: "center",
            }}
          >
            Chez Exquisse, nous croyons que chaque espace doit raconter une
            histoire : nous intégrons votre vécu dans notre processus de
            création pour donner naissance à un lieu unique et subtilement
            intrinsèque à vous-même.
          </p>
        </div>
      </div>

      <div className="relative w-full mt-24">
        <div className="hidden md:block w-full h-[898px] relative">
          <Image
            src="/univers-big.jpg"
            alt="Background Exquisse"
            fill
            className="object-cover"
            style={{ objectPosition: "bottom" }}
          />

          <div className="absolute inset-0 bg-black/50" />

          <div
            className="absolute text-white"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              width: "469px",
              height: "102px",
              paddingTop: "383px",
              left: "66px",
              fontSize: "15px",
              lineHeight: "20px",
            }}
          >
            Issus d’un environnement où la transmission, le geste et la mémoire
            sont essentiels, nous avons à cœur d’écouter vos histoires, vos
            inspirations, vos souvenirs. Qu’il s’agisse d’un lieu, d’un objet de
            famille ou d’une émotion précise, nous intégrerons cette dimension
            personnelle dans le projet pour concevoir un lieu qui vous ressemble
            profondément.
          </div>

          <div className="absolute top-[20%] right-[5%] w-[463px] h-[498px]">
            <Image
              src="/univers-small.jpg"
              alt="Small Exquisse"
              fill
              className="object-cover shadow-lg"
            />
          </div>
        </div>

        <div className="block md:hidden w-full h-[898px] relative">
          <Image
            src="/univers-big.jpg"
            alt="Background Exquisse"
            fill
            className="object-cover"
            style={{ objectPosition: "center" }}
          />

          <div className="absolute inset-0 bg-black/50" />

          <div
            className="absolute text-white"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              width: "375px",
              height: "140px",
              top: "610px",
              left: "30px",
              fontSize: "16px",
              lineHeight: "20px",
            }}
          >
            Issus d’un environnement où la transmission, le geste et la mémoire
            sont essentiels, nous avons à cœur d’écouter vos histoires, vos
            inspirations, vos souvenirs. Qu’il s’agisse d’un lieu, d’un objet de
            famille ou d’une émotion précise, nous intégrerons cette dimension
            personnelle dans le projet pour concevoir un lieu qui vous ressemble
            profondément.
          </div>
        </div>
      </div>

      <div className="relative w-full mt-16 flex flex-col md:flex-row gap-4 md:gap-8 items-start px-4 md:px-20">
        <div className="hidden md:flex w-full gap-8">
          <div
            className="w-[240px]"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              fontStyle: "Light",
              lineHeight: "20px",
              marginTop: "20px",
            }}
          >
            Parce que nous venons d’un monde d’artisans, nous avons appris que
            la beauté naît de la relation entre les personnes. C’est pourquoi
            chaque projet que nous signons est le fruit d’un lien de confiance,
            d’une écoute sincère, et d’une volonté partagée de créer quelque
            chose d’unique.
          </div>

          <div className="flex flex-col">
            <p
              className="mb-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              07
            </p>
            <div className="relative w-[315px] h-[457px]">
              <Image
                src="/univers8.jpg"
                alt="Image 1 Desktop"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <p
              className="mb-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              08
            </p>
            <div className="relative w-[733px] h-[457px]">
              <Image
                src="/univers9.jpg"
                alt="Image 2 Desktop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="md:hidden flex flex-col w-full">
          <div className="flex flex-col mx-auto w-[380px]">
            <p
              className="mb-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              07
            </p>
            <div className="relative w-full h-[457px]">
              <Image
                src="/univers8.jpg"
                alt="Image 1 Mobile"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div
            className="mx-auto text-left mt-4"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "16px",
              lineHeight: "20px",
              width: "293px",
              height: "160px",
            }}
          >
            Parce que nous venons d’un monde d’artisans, nous avons appris que
            la beauté naît de la relation entre les personnes.
            <br />
            <br />
            C’est pourquoi chaque projet que nous signons est le fruit d’un lien
            de confiance, d’une écoute sincère, et d’une volonté partagée de
            créer quelque chose d’unique.
          </div>

          <div className="flex flex-col mx-auto w-full mt-4">
            <div className="relative w-full h-[804px]">
              <Image
                src="/univers9.jpg"
                alt="Image 2 Mobile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full mt-24">
        <div className="hidden md:flex w-full relative h-[379px] px-16 gap-4 items-start">
          <div className="flex flex-col">
            <p
              className="mb-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              09
            </p>
            <div className="relative w-[312px] h-[379px]">
              <Image
                src="/univers10.jpg"
                alt="Image 1 Desktop"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <p
              className="mb-2"
              style={{
                fontFamily: "Helvetica Now Display",
                fontWeight: 300,
                fontSize: "14px",
              }}
            >
              10
            </p>
            <div className="relative w-[312px] h-[379px]">
              <Image
                src="/univers11.jpg"
                alt="Image 2 Desktop"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div
            className="flex items-start"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "15px",
              lineHeight: "20px",
              marginTop: "20px",
              width: "466px",
              height: "100px",
            }}
          >
            <div className="self-start">
              Notre ADN est artisanal. Issus de la Menuiserie Rossi, présente à
              Monaco depuis plus de 70 ans, nous avons conservé ce qui en fait
              la force : l’amour du geste juste, la qualité du fait-main, et la
              capacité à fabriquer ce que nous concevons. Cela réduit les
              intermédiaires, renforce notre maîtrise, et garantit des
              réalisations à la hauteur de vos attentes.
            </div>
          </div>
        </div>

        <div className="md:hidden flex flex-col w-full gap-4 px-4">
          <div
            className="w-full text-left"
            style={{
              fontFamily: "Helvetica Now Display",
              fontWeight: 325,
              fontSize: "16px",
              lineHeight: "20px",
            }}
          >
            Notre ADN est artisanal. Issus de la Menuiserie Rossi, présente à
            Monaco depuis plus de 70 ans, nous avons conservé ce qui en fait la
            force : l’amour du geste juste,
            <br />
            la qualité du fait-main, et la capacité à fabriquer ce que nous
            concevons.
            <br />
            <br />
            Cela réduit les intermédiaires, renforce notre maîtrise, et garantit
            des réalisations à la hauteur de vos attentes.
          </div>

          <div className="relative mx-auto w-[380px] flex flex-col">
            <div className="relative w-full h-[409px]">
              <Image
                src="/univers10.jpg"
                alt="Image 1 Mobile"
                fill
                className="object-cover object-center"
              />
            </div>
            <div className="flex justify-end mt-1">
              <p
                style={{
                  fontFamily: "Helvetica Now Display",
                  fontWeight: 300,
                  fontSize: "14px",
                }}
              >
                09
              </p>
            </div>
          </div>

          <div className="relative w-full h-[379px] flex flex-col">
            <div className="relative w-full h-full">
              <Image
                src="/univers11.jpg"
                alt="Image 2 Mobile"
                fill
                className="object-cover object-center"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 40% 100%, 0 90%)",
                }}
              />
            </div>
            <div className="flex justify-end mt-1">
              <p
                style={{
                  fontFamily: "Helvetica Now Display",
                  fontWeight: 300,
                  fontSize: "14px",
                }}
              >
                10
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full bg-white mt-24">
        <div className="hidden md:flex flex-col w-full px-16 py-6">
          <div className="w-full flex justify-between items-start">
            <div
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "15px",
                lineHeight: "20px",
                width: "185px",
              }}
            >
              2, boulevard de France <br />
              98000 Monaco
            </div>

            <div
              className="flex flex-col items-center"
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "15px",
                lineHeight: "20px",
              }}
            >
              Linkedin <br />
              Instagram
            </div>

            <div
              className="text-right"
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "15px",
                lineHeight: "20px",
                width: "200px",
              }}
            >
              (+377) 37 70 31 36 <br />
              exquisse@menuiserie-rossi.mc
            </div>
          </div>

          <div className="w-full border-t border-black mt-3 flex justify-between items-center pt-2">
            <span
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "10px",
                textTransform: "uppercase",
              }}
            >
              2025©exquisse
            </span>
            <span
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "10px",
                textTransform: "uppercase",
              }}
            >
              Mentions légales
            </span>
          </div>
        </div>

        <div className="block md:hidden flex flex-col w-full px-4 py-6">
          <div
            className="flex flex-col items-center gap-1 mt-3"
            style={{
              fontFamily: "PP Eiko",
              fontWeight: 100,
              fontSize: "15px",
              lineHeight: "16px",
              textAlign: "center",
            }}
          >
            <span>Linkedin</span>
            <span>Instagram</span>
          </div>

          <div
            className="flex flex-col items-center gap-1 mt-3"
            style={{
              fontFamily: "PP Eiko",
              fontWeight: 100,
              fontSize: "15px",
              lineHeight: "20px",
              textAlign: "center",
            }}
          >
            <span>2, boulevard de France</span>
            <span>98000 Monaco</span>
            <span>+33 6 76 63 44V 80</span>
            <span>exquisse@menuiserie-rossi.mc</span>
          </div>

          <div className="w-full border-t border-black mt-4 pt-2 flex justify-between items-center">
            <span
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "10px",
                textTransform: "uppercase",
              }}
            >
              2025©exquisse
            </span>
            <span
              style={{
                fontFamily: "PP Eiko",
                fontWeight: 100,
                fontSize: "10px",
                textTransform: "uppercase",
              }}
            >
              Mentions légales
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
