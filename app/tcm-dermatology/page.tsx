import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ConditionCarousel from "../../components/ConditionCarousel";
import { BOOKING_URL } from "@/lib/booking";

const INSURANCE_URL = "https://patientportal.allacuservices.com/andyboehm";

export const metadata: Metadata = {
  title: "TCM Dermatology | Chinese Medicine for Skin Conditions",
  description:
    "Individualized Chinese medicine care for eczema, psoriasis, acne, rosacea, and urticaria through acupuncture, Chinese herbal medicine, nutrition, and lifestyle guidance.",
  alternates: { canonical: "/tcm-dermatology" },
  openGraph: {
    title: "TCM Dermatology | Andy Boehm, LAc",
    description:
      "A natural, individualized approach to chronic and recurring skin conditions through Chinese medicine.",
    url: "https://www.acuwithandy.com/tcm-dermatology",
    type: "website",
  },
};

export default function TCMDermatologyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FCFCF8] text-[#1F2A24]">
        <section className="overflow-hidden bg-white px-6 py-12 md:py-20">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B767B]">
                TCM Dermatology · New York City
              </p>
              <h1
                className="mt-6 text-5xl leading-[1.05] text-[#263B38] md:text-7xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                TCM Dermatology
              </h1>
              <p
                className="mt-6 max-w-xl text-2xl leading-snug text-[#5B767B]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                A natural approach to skin health.
              </p>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#1F2A24]/75 md:text-lg">
                Individualized care for chronic and recurring skin conditions
                through Chinese herbal medicine, acupuncture, nutrition, and
                lifestyle guidance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#5B767B] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#435F64]"
                >
                  Book an Appointment
                </a>
              </div>
            </div>

            <figure className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] bg-[#E8E9E3]">
              <Image
                src="/tcm-dermatology-hero.jpg"
                alt="Anatomical model showing the layers of skin and hair follicles"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-[center_70%]"
              />
            </figure>
          </div>
        </section>

        <nav aria-label="On this page" className="hidden border-y border-[#D9DCD3] px-6 md:block">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-3 py-4 text-sm text-[#435F64]">
            <a className="hover:underline" href="#process">Clinical process</a>
            <a className="hover:underline" href="#care-options">Appointment options</a>
            <a className="hover:underline" href="#conditions">Conditions</a>
            <a className="hover:underline" href="#faq">FAQs</a>
          </div>
        </nav>

        <section id="process" className="scroll-mt-8 bg-[#5B767B] px-6 py-12 text-[#FCFCF8] md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {[
                [
                  "01",
                  "Initial Skin Assessment",
                  "We assess your skin and review your health history, digestion, sleep, and possible flare triggers. We discuss how your skin affects daily life and what you’d most like to improve.",
                ],
                [
                  "02",
                  "Personalized Treatment Plan",
                  "I build a plan around your symptoms and priorities. Depending on your needs, it may include a custom Chinese herbal formula, topical treatments, acupuncture, and practical dietary guidance.",
                ],
                [
                  "03",
                  "Progress Monitoring",
                  "At each follow-up, we track changes you can see and feel, from itching, dryness, and inflammation to how often flares occur. I use those changes to fine-tune your herbal formula and overall plan.",
                ],
                [
                  "04",
                  "Long-term Skin Management",
                  "As your skin becomes more stable, we shift toward a maintenance routine that fits your daily life. You’ll know what to keep doing, which early signs of a flare to watch for, and when to check in.",
                ],
              ].map(([number, title, description], index) => (
                <article
                  key={title}
                  className="relative flex min-h-[20rem] flex-col rounded-[1.5rem] border-t-4 border-[#5B767B] bg-[#F0F1EA] px-6 py-7 md:px-7"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-6xl font-semibold leading-none text-[#5B767B]"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {number}
                    </span>
                    {index < 3 && (
                      <span className="hidden text-2xl font-light text-[#5B767B] xl:inline" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                  <h3
                    className="mt-8 text-2xl font-semibold leading-tight text-[#263B38]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {title}
                  </h3>
                  {index === 0 && (
                    <figure className="relative mt-5 min-h-[12rem] overflow-hidden rounded-xl bg-[#E8E9E3] md:min-h-[14rem]">
                      <Image
                        src="/pexels-tara-winstead-7722676.jpg"
                        alt="Stethoscope and notes prepared for an initial skin assessment"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover object-[center_70%]"
                      />
                    </figure>
                  )}
                  {index === 2 && (
                    <figure className="relative mt-5 min-h-[12rem] overflow-hidden rounded-xl bg-[#E8E9E3] md:min-h-[14rem]">
                      <Image
                        src="/dermatology.jpg"
                        alt="Close view of skin as part of an individualized dermatology assessment"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  {index === 1 && (
                    <figure className="relative mt-5 min-h-[12rem] overflow-hidden rounded-xl bg-[#E8E9E3] md:min-h-[14rem]">
                      <Image
                        src="/IMG_2184.jpeg"
                        alt="A variety of Chinese herbs prepared for individualized treatment"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  {index === 3 && (
                    <figure className="relative mt-5 min-h-[12rem] overflow-hidden rounded-xl bg-[#E8E9E3] md:min-h-[14rem]">
                      <Image
                        src="/skin-management.jpg"
                        alt="A nourishing meal as part of practical long-term skin care"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover"
                      />
                    </figure>
                  )}
                  <p className="mt-4 text-sm leading-7 text-[#1F2A24]/75 md:text-base">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="care-options" className="scroll-mt-8 bg-[#EFEBFA] px-6 py-12 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 lg:grid-cols-2">
              <article className="flex flex-col rounded-[2rem] border border-[#E3DED4] bg-[#FCFCF8] p-7 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B767B]">
                  In-person
                </p>
                <figure className="relative mt-6 h-72 w-full overflow-hidden rounded-2xl bg-[#E8E9E3] md:h-80">
                  <Image
                    src="/needle.jpg"
                    alt="Close-up of acupuncture needles used during a treatment"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </figure>
                <h3 className="mt-4 text-3xl md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
                  Acupuncture + Herbal
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className="inline-block w-fit rounded-full bg-[#F1FFE0] px-4 py-2 text-sm font-medium text-[#1F2A24]">
                    Starts at $150
                  </p>
                  <p className="text-sm font-medium text-[#435F64]">60-minute appointment</p>
                </div>
                <p className="mt-5 leading-7 text-[#1F2A24]/75">
                  Skin assessment, acupuncture treatment, and customized herbal prescription.
                </p>
                <p className="mt-4 text-sm leading-6 text-[#1F2A24]/65">
                  Herbal formulas are billed separately and fulfilled through
                  Kamwo Herbal Pharmacy in New York City. Prescriptions may be
                  picked up, messenger-delivered within Manhattan, or shipped.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-[#F1FFE0] px-6 py-3 text-sm font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
                  >
                    Book Appointment
                  </a>
                  <a
                    href={INSURANCE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full border border-[#5B767B]/40 px-6 py-3 text-sm font-medium text-[#435F64] transition hover:bg-[#E9EFEB]"
                  >
                    Verify Insurance Benefits
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-[2rem] border border-[#E3DED4] bg-[#FCFCF8] p-7 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5B767B]">
                  Virtual or In-Person
                </p>
                <figure className="relative mt-6 h-72 overflow-hidden rounded-2xl bg-[#E8E9E3] md:h-80">
                  <Image
                    src="/herbal-formula.jpg"
                    alt="Customized Chinese herbal formula"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </figure>
                <h3 className="mt-4 text-3xl md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
                  Herbal Consultation
                </h3>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className="inline-block w-fit rounded-full bg-[#F1FFE0] px-4 py-2 text-sm font-medium text-[#1F2A24]">
                    $90
                  </p>
                  <p className="text-sm font-medium text-[#435F64]">30-minute appointment</p>
                </div>
                <p className="mt-5 leading-7 text-[#1F2A24]/75">
                  Individualized skin assessment and customized Chinese herbal prescription.
                </p>
                <p className="mt-4 text-sm leading-6 text-[#1F2A24]/65">
                  Herbal formulas are billed separately and fulfilled through
                  Kamwo Herbal Pharmacy in New York City. Prescriptions may be
                  picked up, messenger-delivered within Manhattan, or shipped.
                </p>
                <div className="mt-8">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-[#F1FFE0] px-6 py-3 text-sm font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
                  >
                    Book Appointment
                  </a>
                </div>
              </article>
            </div>

          </div>
        </section>

        <section className="bg-[#E7D0C3] px-6 py-12 md:py-20">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-white bg-[#FCFCF8] px-7 py-10 text-center shadow-sm md:px-12 md:py-14">
            <div className="text-4xl tracking-[0.25em] text-[#D4AF37] md:text-5xl" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <blockquote
              className="mx-auto mt-6 max-w-4xl text-2xl leading-relaxed text-[#263B38] md:text-4xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              “I’m so glad that I found Andy’s practice! I have had eczema to some degree most of my adult life and have been impressed with how effective the acupuncture and herbal treatments have been. My experience has been that Andy has a real gift for implementing Traditional Chinese Medicine – I feel much better than I have in a long time.”
            </blockquote>
            <a
              href="https://share.google/ikzNq2qBgIa7ogJU0"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-[#62757B] px-8 py-4 text-sm font-medium text-white transition hover:opacity-90"
            >
              Read Google Reviews →
            </a>
          </div>
        </section>

        <section id="conditions" className="scroll-mt-8 bg-[#5B767B] px-6 py-12 text-[#FCFCF8] md:py-20">
          <div className="mx-auto max-w-7xl">
            <ConditionCarousel darkControls />
          </div>
        </section>

        <section id="faq" className="scroll-mt-8 bg-white px-6 py-12 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B767B]">
                FAQ
              </p>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
                Frequently Asked Questions
              </h2>
            </div>
            <div className="divide-y divide-[#D9D4C9] border-y border-[#D9D4C9]">
              {[
                [
                  "Can I use my insurance?",
                  "Insurance coverage would need to be verified for acupuncture services. Herbal consultations are not covered by insurance.",
                ],
                [
                  "Can I receive care virtually?",
                  "Telemedicine is available for herbal consultations. Meetings are held over the protected platform Google Meet, and herbal formulas can be shipped through Kamwo Herbal Pharmacy.",
                ],
              ].map(([question, answer]) => (
                <details key={question} className="group py-5 md:py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left marker:hidden">
                    <h3 className="text-xl leading-snug md:text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
                      {question}
                    </h3>
                    <span className="shrink-0 text-2xl font-light text-[#5B767B] transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="max-w-3xl pt-4 text-sm leading-7 text-[#1F2A24]/75 md:text-base">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#5B767B] px-6 py-12 text-[#FCFCF8] md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                Andy Boehm, LAc
              </p>
              <h2 className="mt-4 text-4xl leading-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
                Begin a conversation.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/80">
                Discuss your skin concerns and explore an individualized care
                plan with acupuncture and Chinese herbal medicine.
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#F1FFE0] px-6 py-3.5 text-sm font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
            >
              Book an Appointment
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
