import { KeycapWord } from "@/components/ui/keycap";
import { InstagramIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { socials } from "@/content/site";

const icons = { instagram: InstagramIcon, mail: MailIcon, linkedin: LinkedInIcon };

export function Footer() {
  return (
    <footer className="container-content flex flex-col items-center gap-9 pt-10 pb-14 text-center md:pt-12 lg:pt-14 lg:pb-16">
      <h2 className="sr-only">Let&apos;s connect</h2>
      <div className="flex flex-col items-center gap-2 lg:gap-2.5" aria-hidden>
        <KeycapWord word="LET'S" colors={["coral", "coral", "coral", "orange", "orange"]} />
        <KeycapWord
          word="CONNECT"
          colors={["yellow", "yellow", "yellow", "blue", "blue", "purple", "purple"]}
        />
      </div>

      <p className="type-body max-w-[26rem] lg:max-w-[32rem]">
        <span className="hidden lg:inline">
          I&apos;m always up for a good conversation and a cup of coffee, so feel free to contact me if you
          want to talk design :)
        </span>
        <span className="lg:hidden">
          I&apos;m always up for a good conversation so feel free to contact me if you want to talk design :)
        </span>
      </p>

      <ul className="flex items-center gap-6">
        {socials.map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full text-ink-700 transition-[color,transform] duration-(--duration-press) ease-(--ease-out) hover-fine:text-muted active:scale-[0.94]"
              >
                <Icon size={28} />
              </a>
            </li>
          );
        })}
      </ul>
    </footer>
  );
}
