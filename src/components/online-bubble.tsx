/** The blinking mint glass drop that marks "Online" in the navbar and on the phone banner. */
export function OnlineBubble() {
  return (
    <span className="online-blink relative flex">
      <span className="online-bubble relative flex overflow-hidden rounded-full rounded-bl-[0.25rem] bg-logo-mint px-2.5 py-2 font-bold text-brand [text-shadow:none] xl:px-6 xl:py-2.5">
        <span aria-hidden className="absolute top-1.5 left-2.5 h-1.5 w-4 -rotate-12 rounded-full bg-white xl:left-3" />
        <span aria-hidden className="online-shine absolute inset-y-0 left-0 w-4 bg-white/70" />
        <span className="relative">Online</span>
      </span>
    </span>
  );
}
