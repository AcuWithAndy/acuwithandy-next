"use client";

import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { BOOKING_URL } from "@/lib/booking";

const INSURANCE_URL = "https://patientportal.allacuservices.com/andyboehm";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [mobileFaqOpen, setMobileFaqOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen || faqOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, faqOpen]);

  useEffect(() => {
    if (!faqOpen && !menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFaqOpen(false);
        setMenuOpen(false);
      }
    };
    const closeOnResize = () => {
      if (window.innerWidth < 1536) {
        setFaqOpen(false);
      } else {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnResize);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [faqOpen, menuOpen]);

  useEffect(() => {
    if (!servicesOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!servicesMenuRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [servicesOpen]);

  const leadingLinks = [["Home", "/"]];

  const serviceLinks = [
    ["General Services", "/services"],
    ["TCM Dermatology", "/tcm-dermatology"],
    ["Virtual Herbal Consultation", "/virtual-herbal-consultation"],
  ];

  const links = [
    ["About Me", "/about-me"],
    ["Blog", "/blog"],
    ["Contact", "/contact"],
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#5B767B]">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-6 py-5 md:px-8 2xl:gap-x-12">
          <a
            href="/"
            className="shrink-0 whitespace-nowrap text-2xl leading-none text-white md:text-[1.35rem] lg:text-[1.45rem]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Andy Boehm, LAc.
          </a>

          <div className="hidden justify-start 2xl:flex">
            <div className="flex items-center gap-4 text-xs tracking-wide text-white lg:gap-6">
              {leadingLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="whitespace-nowrap transition hover:text-white/75"
                >
                  {label}
                </a>
              ))}

              <div ref={servicesMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen(!servicesOpen)}
                  aria-expanded={servicesOpen}
                  aria-controls="desktop-services-menu"
                  className="flex items-center gap-1 whitespace-nowrap transition hover:text-white/75"
                >
                  Services
                  <span
                    aria-hidden="true"
                    className={`text-xs transition-transform ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {servicesOpen && (
                  <div
                    id="desktop-services-menu"
                    className="absolute left-1/2 top-full z-50 mt-4 flex w-72 -translate-x-1/2 flex-col rounded-2xl border border-[#E6E2D8] bg-[#FCFCF8] p-2 text-sm tracking-normal text-[#1F2A24] shadow-xl"
                  >
                    {serviceLinks.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        onClick={() => setServicesOpen(false)}
                        className="rounded-xl px-4 py-3 transition hover:bg-[#EFEBFA] hover:text-[#4A4368]"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="whitespace-nowrap transition hover:text-white/75"
                >
                  {label}
                </a>
              ))}

              <div className="relative 2xl:mr-12">
                <button
                  type="button"
                  onClick={() => setFaqOpen(!faqOpen)}
                  aria-expanded={faqOpen}
                  aria-controls="desktop-faq-drawer"
                  className="flex items-center gap-1 whitespace-nowrap transition hover:text-white/75"
                >
                  FAQ
                  <span
                    className={`text-xs transition-transform ${
                      faqOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

              </div>
            </div>
          </div>

          <div className="hidden items-center gap-3 2xl:flex">
            <div className="flex items-center gap-4 border-r border-white/20 pr-5">
              <a
                href="https://instagram.com/acuwithandy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-lg text-white transition hover:text-[#F1FFE0]"
              >
                <FaInstagram />
              </a>

              <a
                href="https://facebook.com/profile.php?id=61571352335709"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-lg text-white transition hover:text-[#F1FFE0]"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://tiktok.com/@acuwithandy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-lg text-white transition hover:text-[#F1FFE0]"
              >
                <FaTiktok />
              </a>
            </div>

            <a
              href={INSURANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[#EFEBFA] px-4 py-3 text-sm font-medium text-[#4A4368] transition hover:bg-[#E2D9F3]"
            >
              Verify Insurance
            </a>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-[#F1FFE0] px-5 py-3 text-sm font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
            >
              Book Appointment
            </a>
          </div>

          <div className="col-start-3 flex items-center justify-self-end gap-2 2xl:hidden">
            <div className="hidden items-center gap-3 border-r border-white/20 pr-3 md:flex">
              <a
                href="https://instagram.com/acuwithandy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-base text-white transition hover:text-[#F1FFE0]"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com/profile.php?id=61571352335709"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-base text-white transition hover:text-[#F1FFE0]"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://tiktok.com/@acuwithandy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-base text-white transition hover:text-[#F1FFE0]"
              >
                <FaTiktok />
              </a>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <a
                href={INSURANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-full bg-[#EFEBFA] px-3 py-2 text-xs font-medium text-[#4A4368] transition hover:bg-[#E2D9F3]"
              >
                Verify Insurance
              </a>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-full bg-[#F1FFE0] px-3 py-2 text-xs font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
              >
                Book Appointment
              </a>
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              className="text-3xl leading-none text-white"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl gap-2 px-6 pb-3 sm:hidden">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-[#F1FFE0] px-3 py-3 text-center text-sm font-medium leading-tight text-[#1F2A24] transition hover:bg-[#E2F5C8]"
          >
            Book Appointment
          </a>
          <a
            href={INSURANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-[#EFEBFA] px-3 py-3 text-center text-sm font-medium leading-tight text-[#4A4368] transition hover:bg-[#E2D9F3]"
          >
            Verify Insurance
          </a>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[999] hidden 2xl:block ${
          faqOpen ? "" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close FAQ menu"
          tabIndex={faqOpen ? 0 : -1}
          onClick={() => setFaqOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/30 transition-opacity duration-300 ${
            faqOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          id="desktop-faq-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="FAQ menu"
          aria-hidden={!faqOpen}
          inert={!faqOpen}
          className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#FCFCF8] px-8 py-10 shadow-2xl transition-transform duration-300 sm:px-12 ${
            faqOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-16 flex items-center justify-between border-b border-[#E6E2D8] pb-6">
            <h2 className="text-3xl text-[#1F2A24]" style={{ fontFamily: "var(--font-heading)" }}>
              Frequently Asked Questions
            </h2>
            <button
              type="button"
              onClick={() => setFaqOpen(false)}
              className="ml-4 text-4xl font-light leading-none text-[#1F2A24] transition hover:text-[#4A4368]"
              aria-label="Close FAQ menu"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col">
            <a
              href="/faq/general"
              onClick={() => setFaqOpen(false)}
              className="border-b border-[#E6E2D8] py-6 text-2xl text-[#1F2A24] transition hover:text-[#4A4368]"
            >
              General FAQ <span aria-hidden="true">→</span>
            </a>
            <a
              href="/faq/herbal-medicine"
              onClick={() => setFaqOpen(false)}
              className="py-6 text-2xl text-[#1F2A24] transition hover:text-[#4A4368]"
            >
              Herbal Medicine FAQ <span aria-hidden="true">→</span>
            </a>
          </nav>
        </aside>
      </div>

      <div
        className={`fixed inset-0 z-[999] 2xl:hidden ${
          menuOpen ? "" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/30 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute inset-y-0 right-0 flex w-[88vw] max-w-sm flex-col overflow-y-auto bg-[#5B767B] px-7 pb-8 pt-6 text-white shadow-2xl transition-transform duration-500 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="mb-8 flex items-center justify-end">
              <button
                onClick={() => setMenuOpen(false)}
                className="text-4xl font-light leading-none text-white"
                aria-label="Close menu"
              >
                ×
              </button>
            </div>

            <div
              className="flex flex-col gap-5 text-2xl leading-tight text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {leadingLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-white/75"
                >
                  {label}
                </a>
              ))}

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  className="flex w-full items-center justify-between transition hover:text-white/75"
                >
                  <span>Services</span>
                  <span
                    aria-hidden="true"
                    className={`text-base transition-transform duration-300 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {mobileServicesOpen && (
                  <div className="ml-4 mt-4 flex flex-col gap-4 text-lg text-white/80">
                    {serviceLinks.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="transition hover:text-white"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-white/75"
                >
                  {label}
                </a>
              ))}

              <div>
                <button
                  type="button"
                  onClick={() => setMobileFaqOpen(!mobileFaqOpen)}
                  className="flex w-full items-center justify-between transition hover:text-white/75"
                >
                  <span>FAQ</span>
                  <span
                    className={`text-base transition-transform duration-300 ${
                      mobileFaqOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {mobileFaqOpen && (
                  <div className="ml-4 mt-4 flex flex-col gap-4 text-lg text-white/80">
                    <a
                      href="/faq/general"
                      onClick={() => setMenuOpen(false)}
                      className="transition hover:text-white"
                    >
                      General FAQ
                    </a>

                    <a
                      href="/faq/herbal-medicine"
                      onClick={() => setMenuOpen(false)}
                      className="transition hover:text-white"
                    >
                      Herbal Medicine FAQ
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1" />

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-10 rounded-full bg-[#F1FFE0] py-5 text-center text-lg font-medium text-[#1F2A24] transition hover:bg-[#E2F5C8]"
            >
              Book Appointment
            </a>

            <a
              href={INSURANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-full bg-[#EFEBFA] py-5 text-center text-lg font-medium text-[#4A4368] transition hover:bg-[#E2D9F3]"
            >
              Verify Insurance
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
