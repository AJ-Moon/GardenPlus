import { clients } from "@/lib/site-content";

/**
 * Compact scrolling client strip for the homepage.
 * The full owner-supplied client list lives on /clients.
 *
 * The shared site observer pauses the CSS animation when this strip is offscreen.
 * Reduced-motion visitors see the stationary strip.
 */
export function ClientsSection() {
  return (
    <section data-gp-marquee className="home-clients border-y border-border bg-background py-16 md:py-20">
      <p className="mb-12 text-center text-sm uppercase tracking-[0.2em] text-muted-foreground">
        Trusted by Homeowners & Businesses Alike
      </p>

      <div
        className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        role="group"
        aria-label="Selected GardenPlus clients"
      >
        <div className="flex w-max animate-marquee gap-16 pr-16 motion-reduce:animate-none">
          {/* Rendered twice so the loop is seamless. The copy is hidden from
              assistive tech to avoid reading every name out twice. */}
          {[false, true].map((isDuplicate) => (
            <div
              key={String(isDuplicate)}
              className="flex shrink-0 gap-16 pr-16"
              aria-hidden={isDuplicate || undefined}
            >
              {clients.map((client) => (
                <span
                  key={client.name}
                  className="whitespace-nowrap font-serif text-2xl text-muted-foreground transition-colors hover:text-foreground md:text-3xl"
                >
                  {client.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="home-shell mt-3 flex justify-end motion-reduce:hidden">
        <label className="home-clients-pause inline-flex min-h-6 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
          <input type="checkbox" className="accent-primary" />
          Pause client scroll
        </label>
      </div>
    </section>
  );
}
