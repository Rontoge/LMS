
import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { BiSearch } from "react-icons/bi";

import bannerImg from "../../../public/assets/banner-img-1.svg";
import client1 from "../../../public/assets/client-1.jpg";
import client2 from "../../../public/assets/client-2.jpg";
import client3 from "../../../public/assets/client-3.jpg";

type Props = {};

const Hero: FC<Props> = () => {
  return (
    <section
      className="
        relative isolate flex min-h-screen w-full
        items-center overflow-hidden
        bg-slate-50 text-slate-900
        dark:bg-[#080b14] dark:text-white
      "
    >
      {/* Background gradients */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_15%_45%,rgba(37,99,235,0.10),transparent_45%),radial-gradient(ellipse_at_85%_15%,rgba(56,189,248,0.10),transparent_35%),linear-gradient(135deg,#f8fafc_0%,#eff6ff_50%,#ffffff_100%)]
          dark:bg-[radial-gradient(ellipse_at_15%_45%,rgba(37,42,133,0.22),transparent_45%),radial-gradient(ellipse_at_85%_15%,rgba(35,139,194,0.10),transparent_35%),linear-gradient(135deg,#101625_0%,#090d18_50%,#05070c_100%)]
        "
      />

      {/* Ambient background glow */}
      <div
        className="
          pointer-events-none absolute
          -right-40 top-1/4 -z-10
          h-[450px] w-[450px]
          rounded-full bg-blue-500/10
          blur-[120px]
          dark:bg-blue-500/[0.06]
          hero-glow
        "
      />

      <div
        className="
          relative z-10 mx-auto flex w-full max-w-[1500px]
          flex-col items-center justify-center
          gap-12 px-5 py-20
          sm:px-8
          min-[1000px]:min-h-screen
          min-[1000px]:flex-row
          min-[1000px]:gap-8
          min-[1000px]:px-12
          min-[1000px]:py-12
        "
      >
        {/* LEFT: ILLUSTRATION */}
        <div
          className="
            relative isolate flex w-full
            items-center justify-center
            min-[1000px]:w-[46%]
            min-[1000px]:min-h-[650px]
          "
        >
          {/* Main blue circle */}
          <div
            className="
              pointer-events-none absolute
              left-1/2 top-1/2 z-0
              aspect-square w-[76%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              bg-[radial-gradient(circle_at_35%_35%,#343ba7_0%,#252b80_48%,#151a4c_100%)]
              shadow-[0_0_80px_rgba(51,65,190,0.12)]
              dark:shadow-[0_0_100px_rgba(51,65,190,0.20)]
              sm:w-[70%]
              min-[1000px]:w-[88%]
              min-[1200px]:w-[85%]
            "
          />

          {/* Outer decorative ring */}
          <div
            className="
              pointer-events-none absolute
              left-1/2 top-1/2 z-0
              aspect-square w-[91%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              border border-slate-300/60
              dark:border-white/[0.07]
              sm:w-[85%]
              min-[1000px]:w-[105%]
            "
          />

          {/* Inner decorative ring */}
          <div
            className="
              pointer-events-none absolute
              left-1/2 top-1/2 z-0
              aspect-square w-[83%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              border border-slate-300/50
              dark:border-white/[0.09]
              sm:w-[77%]
              min-[1000px]:w-[96%]
            "
          />

          {/* Soft illustration glow */}
          <div
            className="
              pointer-events-none absolute
              left-1/2 top-1/2 z-0
              h-[55%] w-[55%]
              -translate-x-1/2 -translate-y-1/2
              rounded-full
              bg-blue-400/20
              blur-[65px]
              dark:bg-blue-400/10
            "
          />

          {/* Illustration */}
          <div
            className="
              relative z-10 w-full max-w-[440px]
              hero-float
              sm:max-w-[500px]
              min-[1000px]:max-w-[540px]
              min-[1200px]:max-w-[580px]
            "
          >
            <Image
              src={bannerImg}
              alt="Student learning online with a laptop"
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* RIGHT: HERO CONTENT */}
        <div
          className="
            relative z-10 flex w-full
            flex-col items-center
            text-center
            min-[1000px]:w-[54%]
            min-[1000px]:items-start
            min-[1000px]:text-left
          "
        >
          {/* Introductory label */}
          <div
            className="
              mb-6 inline-flex items-center gap-2
              rounded-full
              border border-blue-500/20
              bg-blue-500/[0.07]
              px-4 py-2
              dark:border-blue-400/20
              dark:bg-blue-400/[0.08]
              hero-fade hero-delay-1
            "
          >
            <span
              className="
                h-2 w-2 rounded-full
                bg-[#39c1f3]
                shadow-[0_0_10px_#39c1f3]
              "
            />

            <span
              className="
                text-xs font-semibold uppercase
                tracking-[0.16em]
                text-blue-700
                dark:text-blue-200
              "
            >
              Learn without limits
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="
              w-full max-w-[700px]
              text-[38px] font-bold
              leading-[1.13] tracking-[-0.04em]
              text-slate-900
              dark:text-white
              sm:text-[48px]
              min-[1000px]:text-[48px]
              min-[1200px]:text-[56px]
              min-[1500px]:text-[62px]
              hero-fade hero-delay-2
            "
          >
            Improve Your Online Learning Experience.

            <span
              className="
                mt-2 block
                bg-gradient-to-r
                from-[#39c1f3]
                via-[#67c5f4]
                to-[#8b9aff]
                bg-clip-text
                text-transparent
              "
            >
              Learn Better. Achieve More.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mt-6 w-full max-w-[560px]
              text-base font-normal
              leading-8 tracking-[0.01em]
              text-slate-600
              dark:text-slate-300
              sm:text-lg
              hero-fade hero-delay-3
            "
          >
            Discover quality online courses, develop valuable
            skills, and learn at your own pace with courses
            designed to help you reach your goals.
          </p>

          {/* Course Search */}
          <div
            className="
              relative mt-9 flex
              h-[60px] w-full max-w-[550px]
              overflow-hidden rounded-xl
              border border-slate-200
              bg-white/80
              shadow-[0_12px_40px_rgba(15,23,42,0.07)]
              backdrop-blur-xl
              transition-all duration-300
              focus-within:border-[#39c1f3]/60
              focus-within:ring-4
              focus-within:ring-[#39c1f3]/10
              dark:border-white/10
              dark:bg-white/[0.07]
              dark:shadow-[0_12px_40px_rgba(0,0,0,0.18)]
              hero-fade hero-delay-4
            "
          >
            <input
              type="search"
              placeholder="What would you like to learn?"
              aria-label="Search courses"
              className="
                h-full w-full bg-transparent
                px-5 text-base
                text-slate-900 outline-none
                placeholder:text-slate-400
                dark:text-white
                dark:placeholder:text-slate-400
              "
            />

            <button
              type="button"
              aria-label="Search courses"
              className="
                flex h-full w-[65px] shrink-0
                items-center justify-center
                bg-[#39c1f3]
                text-white
                transition-all duration-300
                hover:bg-[#20a9dc]
                hover:shadow-[0_0_25px_rgba(57,193,243,0.35)]
                active:scale-95
              "
            >
              <BiSearch size={28} />
            </button>
          </div>

          {/* Social Proof */}
          <div
            className="
              mt-10 flex w-full max-w-[550px]
              flex-col items-center gap-4
              sm:flex-row sm:gap-5
              min-[1000px]:items-center
              hero-fade hero-delay-5
            "
          >
            {/* Student Avatars */}
            <div className="flex shrink-0 items-center pl-2">
              <Image
                src={client1}
                alt="Student"
                className="
                  h-12 w-12 rounded-full
                  border-[3px] border-slate-50
                  dark:border-[#101625]
                  object-cover
                  transition-transform duration-300
                  hover:-translate-y-1
                "
              />

              <Image
                src={client2}
                alt="Student"
                className="
                  -ml-4 h-12 w-12 rounded-full
                  border-[3px] border-slate-50
                  dark:border-[#101625]
                  object-cover
                  transition-transform duration-300
                  hover:-translate-y-1
                "
              />

              <Image
                src={client3}
                alt="Student"
                className="
                  -ml-4 h-12 w-12 rounded-full
                  border-[3px] border-slate-50
                  dark:border-[#101625]
                  object-cover
                  transition-transform duration-300
                  hover:-translate-y-1
                "
              />
            </div>

            {/* Trust Message */}
            <div
              className="
                text-sm font-medium
                leading-6 text-slate-600
                dark:text-slate-300
                sm:text-left
              "
            >
              <p>Join our learning community.</p>

              <Link
                href="/courses"
                className="
                  mt-1 inline-block
                  font-semibold text-[#159bc7]
                  dark:text-[#39c1f3]
                  transition-colors duration-200
                  hover:text-blue-700
                  dark:hover:text-white
                "
              >
                Explore all courses →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx global>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes heroGlow {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.12);
          }
        }

        .hero-fade {
          opacity: 0;
          animation: heroFadeUp 0.85s ease-out forwards;
        }

        .hero-delay-1 {
          animation-delay: 0.12s;
        }

        .hero-delay-2 {
          animation-delay: 0.25s;
        }

        .hero-delay-3 {
          animation-delay: 0.4s;
        }

        .hero-delay-4 {
          animation-delay: 0.55s;
        }

        .hero-delay-5 {
          animation-delay: 0.7s;
        }

        .hero-float {
          animation: heroFloat 6s ease-in-out infinite;
        }

        .hero-glow {
          animation: heroGlow 8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-fade,
          .hero-float,
          .hero-glow {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
