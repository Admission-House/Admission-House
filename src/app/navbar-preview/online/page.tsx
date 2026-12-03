import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown, GraduationCap, Laptop, Search } from "lucide-react";
import { Logo } from "@/components/ui";

export const metadata: Metadata = { title: "Online highlight previews", robots: { index: false } };

const NAV = ["Home", "Colleges", "Courses", "Online", "Exams", "Compare", "Counselling", "Rewards", "About"];

const CSS = `
@keyframes op-wiggle { 0%, 80%, 100% { transform: rotate(0) } 85% { transform: rotate(-12deg) } 90% { transform: rotate(10deg) } 95% { transform: rotate(-5deg) } }
@keyframes op-hop { 0%, 70%, 100% { transform: translateY(0) } 80% { transform: translateY(-5px) } 90% { transform: translateY(0) } 95% { transform: translateY(-2px) } }
@keyframes op-blink { 0%, 100% { opacity: 1 } 50% { opacity: .25 } }
@keyframes op-draw { 0% { stroke-dashoffset: 100 } 35%, 100% { stroke-dashoffset: 0 } }
.op-wiggle { animation: op-wiggle 3s ease-in-out infinite }
.op-hop { animation: op-hop 2.8s ease-in-out infinite }
.op-blink { animation: op-blink 1.4s ease-in-out infinite }
@keyframes op-float { 0%, 100% { transform: translate(0, 0) scale(1) } 50% { transform: translate(3.5rem, .4rem) scale(1.35) } }
@keyframes op-morph { 0%, 100% { border-radius: 58% 42% 55% 45% / 60% 55% 45% 40% } 50% { border-radius: 42% 58% 45% 55% / 45% 40% 60% 55% } }
@keyframes op-shine { 0%, 60% { transform: translateX(-3rem) skewX(-20deg) } 90%, 100% { transform: translateX(9rem) skewX(-20deg) } }
.op-float { animation: op-float 3.6s ease-in-out infinite }
.op-morph { animation: op-morph 4s ease-in-out infinite }
.op-shine { animation: op-shine 3.2s ease-in-out infinite }
.op-glass { backdrop-filter: blur(5px) saturate(1.8); -webkit-backdrop-filter: blur(5px) saturate(1.8); box-shadow: inset 0 1.5px 1px #fff, inset 0 -3px 6px rgb(6 59 57 / .16), inset 0 0 0 1px rgb(6 59 57 / .12), 0 8px 18px -8px rgb(6 59 57 / .45) }
.op-draw { stroke-dasharray: 100; animation: op-draw 3.2s ease-out infinite }
`;

const OPTIONS: { title: string; note: string; online: React.ReactNode }[] = [
  {
    title: "NEW tag",
    note: "Online ke upar chhota saffron NEW tag, halka sa uchhalta hai.",
    online: (
      <span className="relative font-semibold text-brand">
        Online
        <span className="op-hop absolute -top-4 -right-5 rounded-full bg-marigold px-1.5 py-0.5 text-[0.625rem] leading-none font-bold text-ink">
          NEW
        </span>
      </span>
    ),
  },
  {
    title: "Mint pill with live dot",
    note: "Mint capsule aur blink karta dot, jaise abhi chalu hai.",
    online: (
      <span className="flex items-center gap-2 rounded-full bg-logo-mint px-3.5 py-1.5 font-semibold text-brand">
        <span className="op-blink size-2 rounded-full bg-royal" />
        Online
      </span>
    ),
  },
  {
    title: "Dark button",
    note: "Sabse bold. Dark teal button, laptop icon bright teal me.",
    online: (
      <span className="flex items-center gap-2 rounded-full bg-brand px-4 py-2 font-semibold text-white">
        <Laptop className="size-4 text-teal" aria-hidden />
        Online
      </span>
    ),
  },
  {
    title: "Saffron pill",
    note: "Saffron rang poori navbar me alag dikhta hai, cap hilti hai.",
    online: (
      <span className="flex items-center gap-2 rounded-full bg-marigold px-4 py-2 font-bold text-ink">
        <GraduationCap className="op-wiggle size-[1.125rem]" aria-hidden />
        Online
      </span>
    ),
  },
  {
    title: "Hand drawn circle",
    note: "Pen se gola banaya hua, baar baar draw hota hai. Human-made look.",
    online: (
      <span className="relative px-1 font-semibold text-brand">
        Online
        <svg viewBox="0 0 100 48" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.5rem)] overflow-visible" aria-hidden>
          <path className="op-draw" pathLength={100} d="M62 5C30 1 4 11 4 25s24 20 50 19 43-9 42-22S70 3 38 8" fill="none" stroke="var(--color-marigold)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </span>
    ),
  },
  {
    title: "Two line label",
    note: "Online ke niche chhota text, turant samajh aata hai ki kya milta hai.",
    online: (
      <span className="flex flex-col items-center rounded-xl bg-marigold-50 px-3 py-1.5 leading-tight ring-1 ring-marigold">
        <span className="font-bold text-ink">Online</span>
        <span className="text-[0.6875rem] font-semibold text-ink-80">Degrees</span>
      </span>
    ),
  },
  {
    title: "Liquid glass, teal",
    note: "Kaanch ka capsule, andar teal boondein tairti hain.",
    online: (
      <span className="relative isolate flex overflow-hidden rounded-full font-bold text-brand">
        <span className="op-float absolute top-0 left-1 -z-10 size-7 rounded-full bg-teal" />
        <span className="op-float absolute right-1 -bottom-2 -z-10 size-6 rounded-full bg-royal-100 [animation-direction:reverse]" />
        <span className="op-glass flex items-center gap-2 rounded-full bg-white/35 px-5 py-2.5">
          <Laptop className="size-4" aria-hidden />
          Online
        </span>
      </span>
    ),
  },
  {
    title: "Liquid glass, saffron",
    note: "Wahi kaanch, saffron boondon ke saath. Zyada nazar aata hai.",
    online: (
      <span className="relative isolate flex overflow-hidden rounded-full font-bold text-ink">
        <span className="op-float absolute top-0 left-1 -z-10 size-7 rounded-full bg-marigold" />
        <span className="op-float absolute right-1 -bottom-2 -z-10 size-6 rounded-full bg-sun [animation-direction:reverse]" />
        <span className="op-glass flex items-center gap-2 rounded-full bg-white/35 px-5 py-2.5">
          <GraduationCap className="size-[1.125rem]" aria-hidden />
          Online
        </span>
      </span>
    ),
  },
  {
    title: "Water drop",
    note: "Paani ki boond jaisa shape jo dheere badalta hai, upar se chamak guzarti hai.",
    online: (
      <span className="op-glass op-morph relative flex overflow-hidden bg-logo-mint px-6 py-2.5 font-bold text-brand">
        <span className="absolute top-1.5 left-3 h-1.5 w-4 -rotate-12 rounded-full bg-white" />
        <span className="op-shine absolute inset-y-0 left-0 w-4 bg-white/70" />
        <span className="relative">Online</span>
      </span>
    ),
  },
  glass("Glass capsule", "Same kaanch, seedha gol capsule. Sabse saaf shape.", "rounded-full px-6 py-2.5"),
  glass("Glass soft box", "Gol kono wala chaukor, app button jaisa.", "rounded-xl px-6 py-2.5"),
  glass("Glass leaf", "Do kone gol, do nukile. Patte jaisa.", "rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md px-6 py-2.5"),
  glass("Glass water drop", "Ek kona nukila, asli boond jaisa.", "rounded-full rounded-bl-[0.25rem] px-6 py-2.5"),
  glass("Glass speech bubble", "Neeche chhoti si nok, jaise Online kuch bol raha ho.", "rounded-2xl px-6 py-2.5", true),
];

// The water drop look the client liked, with only the outline changed.
function glass(title: string, note: string, shape: string, tail = false) {
  return {
    title,
    note,
    online: (
      <span className="relative flex">
        {tail && <span className="absolute -bottom-1 left-1/2 size-3 -translate-x-1/2 rotate-45 rounded-[0.1875rem] bg-logo-mint" />}
        <span className={`op-glass relative flex overflow-hidden bg-logo-mint font-bold text-brand ${shape}`}>
          <span className="absolute top-1.5 left-3 h-1.5 w-4 -rotate-12 rounded-full bg-white" />
          <span className="op-shine absolute inset-y-0 left-0 w-4 bg-white/70" />
          <span className="relative">Online</span>
        </span>
      </span>
    ),
  };
}

export default function OnlinePreview() {
  // Design scratch page: visible while developing, 404 on the live site.
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="mx-auto max-w-[84rem] px-4 py-10">
      <style>{CSS}</style>
      <h1 className="font-display text-3xl font-extrabold text-brand">Online ko highlight karne ke options</h1>
      <p className="mt-2 text-ink-80">Jo number pasand aaye wo batao, wahi asli navbar me laga denge.</p>

      {OPTIONS.map((o, n) => (
        <section key={o.title} className="mt-10">
          <h2 className="text-xl font-bold text-brand">
            {n + 1}. {o.title}
          </h2>
          <p className="mt-1 mb-3 text-sm text-muted">{o.note}</p>
          <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-line">
            <div className="flex h-[4.875rem] min-w-max items-center justify-between gap-6 px-5">
              <Logo />
              <ul className="flex h-full items-center">
                {NAV.map((label) => (
                  <li key={label} className="relative flex h-full items-center gap-1 px-3 text-[0.9375rem] font-medium text-ink-80">
                    {label === "Online" ? o.online : label}
                    {(label === "Colleges" || label === "Courses") && <ChevronDown className="size-4" aria-hidden />}
                    {label === "Home" && <span className="absolute inset-x-3 bottom-0 h-[0.1875rem] rounded-t-full bg-teal" />}
                  </li>
                ))}
              </ul>
              <span className="grid size-11 place-items-center rounded-full text-brand ring-1 ring-line">
                <Search className="size-[1.125rem]" aria-hidden />
              </span>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
