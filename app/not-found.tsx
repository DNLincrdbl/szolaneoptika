import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[90rem] flex-col items-center justify-center px-5 pt-32 pb-20 text-center">
      <p className="font-display text-[10rem] leading-none text-ink/80 blur-[6px] select-none sm:text-[16rem]" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl">Ezt az oldalt nem látjuk élesen.</h1>
      <p className="mt-4 max-w-md text-ink/70">Sajnáljuk, de a keresett oldal nem található. Kérjük, ellenőrizd a megadott URL cím helyességét.</p>
      <Link href="/" className="mt-8 rounded-full bg-emerald px-7 py-4 text-paper">
        Vissza a kezdőlapra
      </Link>
    </section>
  );
}
