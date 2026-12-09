import { Pill, Wrap } from "@/components/home/ui";
import EyeChart from "@/components/system/EyeChart";

/** A missing page, read off the eye chart. */
export default function NotFound() {
  return (
    <section className="pt-[80px] pb-20">
      <Wrap>
        <div className="flex min-h-[calc(100svh-180px)] flex-col items-center justify-center gap-14 rounded-[28px] bg-emerald-deep px-6 py-16 text-paper">
          <EyeChart rows={["404", "EZT AZ", "OLDALT", "NEM LÁTJUK", "ÉLESEN."]} className="w-full max-w-3xl" />
          <div className="text-center">
            <h1 className="text-[17px] text-paper/70">A keresett oldal nem található.</h1>
            <Pill href="/" tone="white" className="mt-6">
              Vissza a kezdőlapra
            </Pill>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
