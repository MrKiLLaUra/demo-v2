import Link from "next/link"
import Image from "next/image"
import { Gift, ArrowRight } from "lucide-react"
import { fmt, carSlug, type Car } from "@/lib/car-data"
import { Snowfall } from "@/components/christmas/snowfall"
import { Countdown } from "@/components/christmas/countdown"

// Shows only cars with a real sale price set, so the section hides itself when there are none.
export function ChristmasDeals({ cars }: { cars: Car[] }) {
  const deals = cars.filter(
    c => c.status?.toLowerCase() !== "sold" && c.showPrice === true && c.price !== null &&
      (c.sale_price ?? 0) > 0 && c.sale_price! < c.price!
  )
  if (deals.length === 0) return null

  return (
    <section id="christmas-deals" className="relative scroll-mt-24 border-b border-border bg-card overflow-hidden px-6 md:px-8 py-14 md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(227,31,43,0.22)_0%,transparent_65%)] pointer-events-none" />
      <Snowfall />
      <div className="relative max-w-[1320px] mx-auto">
        <div className="text-center mb-10">
          <Gift className="w-8 h-8 text-[#ffc94d] mx-auto mb-4" />
          <div className="text-[10px] tracking-[0.35em] text-[#ffc94d] mb-2 font-semibold">LIMITED TIME</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-wide leading-none">CHRISTMAS DEALS</h2>
          <p className="text-muted-foreground font-light mt-3">
            {deals.length} {deals.length === 1 ? "car" : "cars"} with reduced prices right now.
          </p>
          <Countdown />
        </div>
        <div className="flex flex-wrap justify-center gap-5">
          {deals.slice(0, 6).map(car => (
            <Link
              key={car.id}
              href={`/cars/${carSlug(car)}`}
              className="group w-full sm:w-[360px] border border-[#ffc94d]/30 hover:border-[#ffc94d] bg-background transition-colors"
            >
              <div className="relative h-48 bg-secondary overflow-hidden">
                {car.images?.preview && (
                  <Image
                    src={car.images.preview}
                    alt={`${car.year} ${car.make} ${car.model}`}
                    fill
                    sizes="(max-width:640px) 100vw,360px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 font-display tracking-wide">
                  SAVE {fmt(car.price! - car.sale_price!)}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl tracking-wide leading-none mb-3">{car.make} {car.model}</h3>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl text-[#ffc94d]">{fmt(car.sale_price!)}</span>
                  <span className="text-sm text-muted-foreground line-through">{fmt(car.price!)}</span>
                  <ArrowRight className="w-4 h-4 ml-auto self-center group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/cars?deals=1"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-9 py-4 font-display text-lg tracking-[0.15em] transition-colors"
          >
            VIEW ALL {deals.length} DEALS
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
