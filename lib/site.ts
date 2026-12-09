/** Business facts, taken from szolaneoptika.hu and the shop's own notices. */
export const SITE = {
  url: "https://www.szolaneoptika.hu",
  name: "Szolane Optika",
  company: "Szolanehome Kft.",
  slogan: "Optika és szemészet Tápiószelén",
  description:
    "A Szolane Optika modern szemvizsgálattal, minőségi szemüvegekkel és kontaktlencsékkel segít, hogy ügyfeleink élesebben, kényelmesebben és magabiztosabban lássák a mindennapjaikat.",
  address: { street: "Jászberényi út 17.", zip: "2766", city: "Tápiószele", full: "2766 Tápiószele, Jászberényi út 17." },
  phones: [
    { label: "+36 20 516 77 06", href: "tel:+36205167706" },
    { label: "+36 20 335 17 03", href: "tel:+36203351703" },
  ],
  email: "szolanehome@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61582861910618",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Szolane+Optika+T%C3%A1pi%C3%B3szele+J%C3%A1szber%C3%A9nyi+%C3%BAt+17",
  mapsEmbed: "https://www.google.com/maps?q=T%C3%A1pi%C3%B3szele,+J%C3%A1szber%C3%A9nyi+%C3%BAt+17&z=16&output=embed",
  providerId: "009735",
} as const;

/** Opening hours, Monday first. `null` is closed. Times are minutes from midnight. */
export const HOURS: { day: string; short: string; open: [number, number] | null }[] = [
  { day: "Hétfő", short: "H", open: null },
  { day: "Kedd", short: "K", open: [8 * 60, 18 * 60] },
  { day: "Szerda", short: "Sze", open: [8 * 60, 16 * 60] },
  { day: "Csütörtök", short: "Cs", open: [8 * 60, 16 * 60] },
  { day: "Péntek", short: "P", open: [8 * 60, 16 * 60] },
  { day: "Szombat", short: "Szo", open: [8 * 60, 12 * 60] },
  { day: "Vasárnap", short: "V", open: null },
];

export const fmtTime = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

export const NAV = [
  { href: "/szemvizsgalat", label: "Szemvizsgálat" },
  { href: "/szemuvegek", label: "Szemüvegek" },
  { href: "/napszemuvegek", label: "Napszemüvegek" },
  { href: "/lencsek", label: "Lencsék" },
  { href: "/akciok", label: "Akciók" },
  { href: "/galeria", label: "Galéria" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/betegtajekoztatok", label: "Betegtájékoztatók" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;

/** The eye doctor who sees patients in the shop, from the shop's poster and licence notice. */
export const DOCTOR = {
  name: "Dr. Böcskei Zsolt Dániel",
  short: "Dr. Böcskei Zsolt",
  title: "szemész szakorvos",
  schedule: "Minden hónap második szombatján, 8:00–12:00",
  fee: "20 000 Ft",
  services: ["Szemészeti vizsgálat", "Szemüvegfelírás", "Szemnyomásmérés", "Zöld- és szürkehályog-szűrés", "Receptírás"],
};

export const LICENCES = [
  {
    field: "Szemészet",
    code: "0700",
    person: "Dr. Böcskei Zsolt Dániel",
    role: "szemész szakorvos",
    register: "94410",
    unit: "000045682",
    note: "Rendelési idő: minden hónap második szombatján, 8:00–12:00",
  },
  {
    field: "Optometria",
    code: "0704",
    person: "Rétyiné Bezzeg Anita",
    role: "nem szakorvosi szakképesítéssel",
    register: "273960",
    unit: "000039541",
  },
];

export const BRANDS = ["Ralph Lauren", "Armani Exchange", "Vogue Eyewear", "Varilux"];

/** The week folded into a few lines: days with the same hours run together, closed days go last. */
export function weekLines() {
  const lines: { days: string; time: string }[] = [];
  let run: typeof HOURS = [];
  const key = (h: (typeof HOURS)[number]) => (h.open ? `${fmtTime(h.open[0])}–${fmtTime(h.open[1])}` : "");
  const flush = () => {
    if (!run.length) return;
    lines.push({ days: run.length > 1 ? `${run[0].day}–${run[run.length - 1].day.toLowerCase()}` : run[0].day, time: key(run[0]) });
    run = [];
  };
  for (const h of HOURS) {
    if (!h.open || (run.length && key(run[0]) !== key(h))) flush();
    if (h.open) run.push(h);
  }
  flush();
  const closed = HOURS.filter((h) => !h.open).map((h) => h.day.toLowerCase());
  if (closed.length) lines.push({ days: closed.join(", ").replace(/^./, (c) => c.toUpperCase()), time: "zárva" });
  return lines;
}
