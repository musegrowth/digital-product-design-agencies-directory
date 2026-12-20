import { clientLogos } from "@/lib/data/marketing";
import { Container } from "@/components/ui/container";

export function LogoTicker() {
  return (
    <section
      aria-labelledby="logo-ticker-heading"
      className="border-y border-border bg-surface/60 py-10 sm:py-12"
    >
      <Container size="wide">
        <p
          id="logo-ticker-heading"
          className="text-center text-overline text-muted-foreground"
        >
          Product and design teams at
        </p>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {clientLogos.map((logo) => (
            <li
              key={logo}
              className="font-display text-lg font-bold text-muted-foreground/60"
            >
              {logo}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
