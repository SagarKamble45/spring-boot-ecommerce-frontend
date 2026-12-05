import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiExternalLink,
  FiHeart,
  FiRotateCcw,
  FiShield,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

import profilePic from "./../assets/profilePic.jpg";

function About() {
  const values = [
    {
      number: "01",
      title: "Curated Selection",
      description:
        "Every product is carefully chosen for quality, design, and everyday value.",
      icon: FiCheckCircle,
    },
    {
      number: "02",
      title: "Fast Fulfillment",
      description:
        "From checkout to doorstep, we focus on speed, reliability, and convenience.",
      icon: FiTruck,
    },
    {
      number: "03",
      title: "Built On Trust",
      description:
        "Secure payments, transparent policies, and support you can rely on.",
      icon: FiShield,
    },
  ];

  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "500+", label: "Curated Products" },
    { value: "50+", label: "Trusted Brands" },
    { value: "99%", label: "Satisfaction Rate" },
  ];

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* Soft Ice-Blue Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-4 py-1.5 text-xs font-semibold text-blue-600">
              <FiShoppingBag size={14} />
              <span>About E-Shop</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Shopping,{" "}
              <span className="text-blue-600">reimagined.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Built for people who value simplicity, quality, and trust. We
              believe online shopping should feel effortless, enjoyable, and
              thoughtfully designed.
            </p>

            {/* Signature Pill Trust Badges from Homepage */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiTruck size={13} />
                Free Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiRotateCcw size={13} />
                Easy Returns
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs">
                <FiShield size={13} />
                Best Quality
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-14 -top-14 h-72 w-72 rounded-full bg-blue-200/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-24 h-64 w-64 rounded-full bg-sky-200/30 blur-3xl" />
        </section>

        {/* Philosophy Section */}
        <section className="rounded-3xl border border-slate-200/80 bg-white px-6 py-10 text-center shadow-2xs sm:px-12 sm:py-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Our Philosophy
            </p>

            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              We don&apos;t just list products. We curate everyday experiences.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Every item in our collection is selected with intention. From
              everyday essentials to lifestyle upgrades, our goal is to help
              you discover products that genuinely elevate your daily routine.
            </p>
          </div>
        </section>

        {/* Value Cards */}
        <section>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.number}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F4F7FF] px-3 py-1 text-xs font-extrabold tracking-wider text-blue-600">
                        {value.number}
                      </span>

                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-100/80 bg-[#F4F7FF] text-blue-600 transition-transform duration-300 group-hover:scale-105">
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-900">
                      {value.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-slate-500">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stats Row */}
        <section className="rounded-3xl border border-blue-100/80 bg-[#F4F7FF]/70 p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-blue-100/80 bg-white px-4 py-6 text-center shadow-2xs"
              >
                <p className="text-3xl font-extrabold tracking-tight tabular-nums text-blue-600 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Founder & Developer Card */}
        <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
          <div className="border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4 text-center sm:px-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-semibold text-blue-600">
              <FiHeart size={12} />
              <span>Founder &amp; Developer</span>
            </span>
          </div>

          <div className="mx-auto max-w-2xl px-6 py-10 text-center sm:px-10">
            <div className="flex justify-center">
              <img
                src={profilePic}
                alt="Sagar Kamble"
                className="h-28 w-28 rounded-full border-4 border-[#F4F7FF] object-cover shadow-md ring-2 ring-blue-100"
              />
            </div>

            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Sagar Kamble
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Designed and built with a focus on clean interfaces, responsive
              layouts, and smooth everyday shopping flows from product discovery
              to checkout.
            </p>

            <a
              href="https://sagark.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-blue-200 bg-[#F4F7FF] px-6 text-sm font-semibold text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <span>View Portfolio</span>
              <FiExternalLink size={15} />
            </a>
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-10 text-center sm:px-12 sm:py-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ready to explore the collection?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Discover products designed to fit your daily routine and elevate your
            space.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-blue-600 px-8 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            <span>Shop Now</span>
            <FiArrowRight size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default About;