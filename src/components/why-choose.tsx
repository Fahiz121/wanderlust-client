import Image from "next/image";

const features = [
  {
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
    icon: "/images/ShieldCheck.png",
  },
  {
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
    icon: "/images/MapTrifold.png",
  },
  {
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
    icon: "/images/Headset.png",
  },
];

export function WhyChoose() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#E9F8FB] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
        <div className="text-center">
          <h2
            id="why-choose-heading"
            className="text-3xl font-light tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
          >
            Why Choose Wanderlust
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-6">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="h-full rounded-sm bg-white p-6 shadow-sm"
            >
              <Image
                src={feature.icon}
                alt=""
                width={32}
                height={32}
                className="size-8"
              />
              <h3 className="mt-4 text-lg font-medium text-zinc-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
