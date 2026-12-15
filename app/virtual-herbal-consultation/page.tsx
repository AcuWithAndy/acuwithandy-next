import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { BOOKING_URL } from "@/lib/booking";

export const metadata = {
  title: "Virtual Herbal Consultation",
  description:
    "Meet with Andy Boehm, LAc for a personalized Chinese herbal medicine consultation by video. $90 for 30 minutes; herbal formulas are billed separately.",
  alternates: {
    canonical: "/virtual-herbal-consultation",
  },
  openGraph: {
    title: "Virtual Herbal Consultation | Andy Boehm, LAc",
    description:
      "Discuss your health history and goals by video and explore personalized Chinese herbal medicine recommendations.",
    url: "https://www.acuwithandy.com/virtual-herbal-consultation",
    type: "website",
  },
};

const steps = [
  {
    number: "01",
    title: "Meet by video",
    description:
      "We’ll talk through your concerns, health history, and what you wish to address.",
  },
  {
    number: "02",
    title: "Discuss your plan",
    description:
      "I’ll share my assessment, and we’ll discuss a personalized herbal formula and any additional supplement recommendations.",
  },
  {
    number: "03",
    title: "Get your herbs",
    description:
      "Herbal formulas are prepared by Kamwo Herbal Pharmacy for pickup or delivery.",
  },
];

const faqs = [
  {
    question: "What video platform is used for my virtual consultation?",
    answer:
      "All virtual consultations are held over Google Meet. A link will be provided by email just before the appointment time.",
  },
  {
    question: "How much will my herbs cost?",
    answer:
      "The $90 fee covers the 30-minute consultation. Herbal formulas are billed separately through Kamwo Herbal Pharmacy; the cost depends on the formula.",
  },
  {
    question: "What should I bring to my visit?",
    answer:
      "Be ready to share your health history, current medications and supplements, and the concerns or goals you’d like to discuss.",
  },
  {
    question: "How do I receive my formula?",
    answer:
      "Formulas are fulfilled through Kamwo Herbal Pharmacy and may be picked up, messenger-delivered within Manhattan, or shipped.",
  },
];

export default function VirtualHerbalConsultationPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FCFCF8] text-[#1F2A24]">
        <section className="bg-white px-6 py-12 md:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
            <div>
              <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#62757B]">
                <span aria-hidden="true" className="h-[3px] w-10 bg-[#E9A900]" />
                Chinese Herbal Medicine
              </p>
              <h1
                className="max-w-xl text-5xl leading-[1.05] md:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Virtual Herbal Consultations
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#1F2A24]/80">
                Meet with me by video to discuss your symptoms, health history,
                and goals. I’ll create a personalized Chinese herbal formula
                appropriate to your individual needs.
              </p>
              <p className="mt-6 text-2xl font-semibold">
                $90 <span className="px-2 text-[#E9A900]">·</span> 30 minutes
              </p>
              <p className="mt-1 text-sm text-[#1F2A24]/75">
                Herbal formulas are billed separately.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#F1FFE0] px-7 py-3 font-semibold text-[#1F2A24] transition hover:bg-[#E2F5C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#62757B]"
              >
                Book a Virtual Consultation
              </a>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-2xl md:min-h-[420px]">
              <Image
                src="/virtual-herbal-consultation.png"
                alt="Chinese herbs arranged on a desk beside a computer in a sunlit loft"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#EFEBFA] px-6 py-14 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2
              className="text-4xl leading-tight md:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              How it works
            </h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="flex min-h-[20rem] flex-col rounded-[1.5rem] border-t-4 border-[#5B767B] bg-white px-6 py-7 md:px-7"
                >
                  <p
                    className="text-6xl font-semibold leading-none text-[#5B767B]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {step.number}
                  </p>
                  <h3
                    className="mt-8 text-2xl font-semibold leading-tight text-[#263B38]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {step.title}
                  </h3>
                  {step.number === "01" && (
                    <figure className="relative mt-5 aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#E8E9E3]">
                      <Image
                        src="/pexels-ron-lach-8681889-cropped.jpg"
                        alt="Laptop and notebook set up for a video consultation"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  {step.number === "02" && (
                    <figure className="relative mt-5 aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#E8E9E3]">
                      <Image
                        src="/pexels-jonathanborba-17820718.jpg"
                        alt="Herbal capsules and powdered herbs arranged on a green surface"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  {step.number === "03" && (
                    <figure className="relative mt-5 aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#E8E9E3]">
                      <Image
                        src="/kamwo-window.webp"
                        alt="Kamwo Meridian Herbs storefront window"
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-[center_16%]"
                      />
                    </figure>
                  )}
                  <p className="mt-4 leading-7 text-[#1F2A24]/75 md:text-base">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white px-6 py-12 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B767B]">
                FAQ
              </p>
              <h2
                className="mt-4 text-4xl leading-tight md:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Frequently Asked Questions
              </h2>
            </div>
            <div className="divide-y divide-[#D9D4C9] border-y border-[#D9D4C9]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5 md:py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left marker:hidden">
                    <h3
                      className="text-xl leading-snug md:text-2xl"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {faq.question}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl font-light text-[#5B767B] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pt-4 text-sm leading-7 text-[#1F2A24]/75 md:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-7xl text-right">
            <a
              href="/faq/herbal-medicine"
              className="font-medium text-[#52676B] underline underline-offset-4 hover:text-[#1F2A24]"
            >
              More about Chinese herbal medicine
            </a>
          </div>
        </section>

        <section className="bg-[#5B767B] px-6 py-12 text-[#FCFCF8] md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                Andy Boehm, LAc
              </p>
              <h2
                className="mt-4 text-4xl leading-tight md:text-5xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Begin a conversation.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/80">
                Discuss your health concerns and explore an individualized
                care plan with Chinese herbal medicine.
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#F1FFE0] px-6 py-3.5 text-sm font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a Virtual Consultation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
