import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    location: "Singapore",
    image: "/images/destinations/image2.png",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/images/destinations/image4.png",
  },
  {
    quote:
      "The Maldives Escape Was Pure Paradise. The Overwater Villa, The Turquoise Water, And The Sunset Dinners Made It A Trip We Will Never Forget.",
    name: "Amara Okafor",
    location: "Lagos, Nigeria",
    image: "/images/destinations/image5.png",
  },
  {
    quote:
      "The Desert Road Trip Was An Incredible Adventure. Every Stop Was Thoughtfully Chosen And The Local Food Recommendations Were Spot On.",
    name: "Lucas Martin",
    location: "Paris, France",
    image: "/images/destinations/image1.png",
  },
];

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-zinc-100 bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
        <Carousel opts={{ align: "start", loop: true }}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="testimonials-heading"
                className="text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
              >
                What Travelers Say
              </h2>
              <p className="mt-2 text-xs text-zinc-600 sm:text-sm">
                Real experiences from our happy travelers
              </p>
            </div>

            <div className="flex shrink-0 gap-3 self-start sm:self-auto">
              <CarouselPrevious
                variant="outline"
                className="static inset-auto my-0 size-9 border-zinc-300 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 sm:size-10"
              />
              <CarouselNext
                variant="outline"
                className="static inset-auto my-0 size-9 border-zinc-300 bg-white text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 sm:size-10"
              />
            </div>
          </div>

          <CarouselContent className="-ml-5 mt-8 sm:mt-10">
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.name}
                className="pl-5 sm:basis-1/2"
              >
                <article className="flex h-full gap-5 rounded-sm border border-zinc-200 bg-white p-3 sm:p-5">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="font-serif text-[11px] leading-relaxed text-zinc-800 sm:text-sm">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="mt-auto pt-3 sm:pt-4">
                      <p className="flex items-center gap-2 text-xs font-medium text-[#1BA7C4] sm:text-sm">
                        <span aria-hidden="true">&mdash;</span>
                        {testimonial.name}
                      </p>
                      <p className="mt-1 text-[10px] text-zinc-500 sm:text-xs">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name}'s travel photo`}
                    width={400}
                    height={400}
                    className="aspect-square w-28 shrink-0 object-cover sm:w-32 lg:w-48"
                  />
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
