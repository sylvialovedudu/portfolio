import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, Heading, Text } from "@/components/ui/typography";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Lemonhead — Illustration",
  description:
    "Lemonhead is a sea otter character universe by Sylvia Leung, featuring illustration zines, 100 Taiwanese Tastes, stickers, Hong Kong buns, and daily drawings.",
};

const characters = [
  { name: "Lemonhead", src: "/images/media/HlHlc9HfTUAjUrLymetXIiMrwF0.png" },
  { name: "Genie", src: "/images/media/VOh0UYbGqCVIIKYeXWXFwV28F0.png" },
  { name: "Mr. Chang", src: "/images/media/TzZ8v3PPeWQbnvCGHWUJtaECWv8.png" },
];

const categories = [
  {
    title: "Illustration Zine",
    copy: "Creative works from the Lemonhead universe, travel comic strips, and casual daily sketches.",
    src: "/images/media/uAQPMComDsOZd3Tq7fh61rFpu0.png",
  },
  {
    title: "100 Taiwanese Taste",
    copy: "An illustrated record celebrating meaningful local dishes collected during my 10+ years residing in Taiwan.",
    src: "/images/media/YHQCTvb1eXlRDO3DYXU872cGIY.png",
  },
  {
    title: "Sticker",
    copy: "Fun, expressive digital stickers created for seamless chat integration across LINE and WhatsApp.",
    src: "/images/media/uIvwRnl2yUuvjTnxYGOM3JRnLI.png",
  },
  {
    title: "Hong Kong Bun",
    copy: "A personal art collection honoring traditional Hong Kong breads and pastries.",
    src: "/images/media/Ii47pJuBuJsZQWHPh8W9qs2n6c.png",
  },
];

const gallery = [
  "/images/media/00BBrpaZ3zpbA8PnGfVrqWXEvDI.png",
  "/images/media/e8sG5qextTuQhKDoL73tLmf0eE.png",
  "/images/media/OjFBOI1DiFjacYdPBP9wdmOqNbQ.png",
  "/images/media/AfRa2lGRAVW77twUIdO66vbXlus.png",
  "/images/media/GvZT5BlqrF2yM8Mdsz0kVOabEQ0.png",
  "/images/media/757hW3cXQaZTUtJDtwRBqg9ZGQc.png",
  "/images/media/YXlUilY93CDknoOU0Qqn2dnLOK4.png",
  "/images/media/0ZV7lcQJlMemNUHJNuMN27W8mHc.png",
  "/images/media/9RmWHwrHxODvqmMpaR11mGfjAM.png",
  "/images/media/ZQzaek1kgCU8lxSyTXtNsrnDLew.png",
  "/images/media/ck16WD3O9Jy83L8dfZFzjLgmLHQ.png",
  "/images/media/NTSySkK2OGpBFLqP4XyiZ2h8xf4.png",
];

export default function LemonHeadPage() {
  return (
    <div className="flex flex-col py-12 md:py-16">
      {/* Intro */}
      <section className="container-content grid items-center gap-10 pb-16 md:grid-cols-2 md:gap-14">
        <div className="overflow-hidden rounded-lg bg-white p-4">
          <Image
            src="/images/media/BghGwcHAaMmU0af4ZFDHiKEqmhA.png"
            alt="Lemonhead the sea otter, Mr. Chang, and mountain genie Gumi making snow angels"
            width={1275}
            height={1300}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
        <div className="flex flex-col gap-4">
          <Eyebrow>My Illustration</Eyebrow>
          <Heading level="display">Lemonhead</Heading>
          <Text>
            Lemonhead is a sea otter who accidentally drifted from the ocean into the city.
          </Text>
          <Text>
            Together with Mr. Chang and the mountain genie Gumi, he runs the &ldquo;Anything I Can
            Help&rdquo; business to help locals try new experiences, like eating spicy curry or
            exploring forests.
          </Text>
          <Text>
            Step by step, Lemonhead learns that discovering new things is always better together.
          </Text>
        </div>
      </section>

      {/* Main Characters */}
      <Section>
        <Heading level="h2" className="text-center">
          Main Characters
        </Heading>
        <div className="mt-10 grid grid-cols-3 gap-6 md:gap-12">
          {characters.map((c) => (
            <div key={c.name} className="flex flex-col items-center gap-3 text-center">
              <div className="relative size-28 md:size-48">
                <Image
                  src={c.src}
                  alt={c.name}
                  fill
                  sizes="(min-width: 810px) 192px, 112px"
                  className="object-contain"
                />
              </div>
              <p className="type-h5 text-heading">{c.name}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Illustration Categories */}
      <Section>
        <div className="flex flex-col gap-16">
          {categories.map((cat) => (
            <div key={cat.title} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Heading level="h3">{cat.title}</Heading>
                <Text className="max-w-[44rem]">{cat.copy}</Text>
              </div>
              <div className="overflow-hidden rounded-md bg-white">
                <Image
                  src={cat.src}
                  alt={cat.title}
                  width={2160}
                  height={1200}
                  sizes="(min-width: 1200px) 1080px, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Daily Drawing Gallery */}
      <Section width="wide">
        <Heading level="h2" className="text-center">
          Daily Drawing Gallery
        </Heading>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((src, i) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-md bg-white">
              <Image
                src={src}
                alt={`Daily drawing illustration ${i + 1}`}
                fill
                sizes="(min-width: 1200px) 440px, (min-width: 810px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
