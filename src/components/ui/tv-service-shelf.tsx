import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowRight, CalendarCheck, CheckCircle2, ChevronDown, ChevronLeft } from "lucide-react";
import { BookingForm } from "@/components/ui/booking-form";
import { cn } from "@/lib/utils";
import audioSoundImg from "@/assets/services/audio-sound.jpg";
import backlightRepairImg from "@/assets/services/backlight-repair.jpg";
import hdmiPortImg from "@/assets/services/hdmi-port.jpg";
import motherboardRepairImg from "@/assets/services/motherboard-repair.jpg";
import oledQledImg from "@/assets/services/oled-qled.jpg";
import powerBoardImg from "@/assets/services/power-board.jpg";
import screenDisplayImg from "@/assets/services/screen-display.jpg";
import smartSoftwareImg from "@/assets/services/smart-software.jpg";
import tconBoardImg from "@/assets/services/tcon-board.jpg";
import tvInspectionImg from "@/assets/services/tv-inspection.jpg";
import wallMountImg from "@/assets/services/wall-mount.jpg";
import wifiNetworkImg from "@/assets/services/wifi-network.jpg";

export type TVServiceItem = {
  id: string;
  name: string;
  short: string;
  sub: string;
  category: string;
  image: string;
  options: string[];
  tagline: string;
  description: string;
  checks: string[];
  symptoms: string;
  process: string;
};

export const TV_SERVICES: TVServiceItem[] = [
  {
    id: "screen-display",
    name: "Screen & Display",
    short: "Screen & Display",
    sub: "Panel & Picture",
    category: "Display & Picture",
    image: screenDisplayImg,
    options: ["LED / LCD TV", "4K Smart TV", "Curved / Large Panel"],
    tagline: "Diagnosis and solutions for lines, colour, brightness and picture faults.",
    description:
      "Whether your screen shows vertical lines, washed-out colours, flickering frames or distorted patches, we inspect the panel, COF ribbons and display driver path before recommending the right fix.",
    checks: [
      "Display panel & LVDS signal path inspection",
      "Colour balance, brightness and gamma verification",
      "Assessment of horizontal or vertical line faults",
    ],
    symptoms: "Vertical or horizontal lines, double images, colour tint, flickering picture, or dim half-screen areas.",
    process: "We isolate whether the issue originates from the signal board, T-Con or display panel and explain viable repair options before work starts.",
  },
  {
    id: "oled-qled",
    name: "OLED & QLED Bonding",
    short: "OLED & QLED",
    sub: "Panel Bonding",
    category: "Advanced Display",
    image: oledQledImg,
    options: ["OLED TV", "QLED / Neo QLED", "Mini-LED"],
    tagline: "Specialised diagnosis for advanced displays and panel bonding.",
    description:
      "High-contrast OLED and QLED panels use ultra-fine flex connections and specialised driver circuits. We test tab/COF bonding and display rails carefully before any intervention.",
    checks: [
      "COF / TAB ribbon & bonding line inspection",
      "OLED / QLED power rail and pixel driver testing",
      "Model & component availability evaluation",
    ],
    symptoms: "Blank display with standby blink, fine horizontal bars, uneven uniformity or colour banding on OLED/QLED panels.",
    process: "Repair is evaluated against the TV model, fault condition and component availability, with clear guidance before proceeding.",
  },
  {
    id: "backlight-repair",
    name: "Backlight Repair",
    short: "Backlight",
    sub: "LED Strip Care",
    category: "Illumination",
    image: backlightRepairImg,
    options: ["32\" – 43\" TV", "50\" – 55\" TV", "65\" & Above"],
    tagline: "LED strip inspection and repair for dark, dim or uneven displays.",
    description:
      "When sound plays normally but the picture looks completely dark or faint under a torchlight, failing LED backlight strips or the LED driver circuit are usually responsible.",
    checks: [
      "Individual LED strip & diffuser lens testing",
      "Constant-current backlight driver voltage check",
      "Thermal dissipation and reflector alignment",
    ],
    symptoms: "Audio plays with a black screen, dim picture, dark patches in corners, or screen flashes once on startup then goes dark.",
    process: "We test the backlight rails and replace faulty LED strips cleanly with matched brightness and diffuser alignment.",
  },
  {
    id: "tcon-board",
    name: "T-Con Board",
    short: "T-Con Board",
    sub: "Timing Control",
    category: "Signal Control",
    image: tconBoardImg,
    options: ["Standard FHD", "4K UHD", "High-Refresh Panel"],
    tagline: "Board inspection and repair for lines, distortion and missing picture areas.",
    description:
      "The Timing Controller (T-Con) translates video signals into precise pixel timing. Faults here often cause negative colours, split screens or missing half-pictures.",
    checks: [
      "Gamma IC, VGH/VGL voltage rail testing",
      "Flat flex ribbon cable & connector cleaning",
      "T-Con board component-level repair or swap",
    ],
    symptoms: "Solarized or negative colours, half-screen black or white, frozen frames or ghosting.",
    process: "We verify T-Con supply voltages and ribbon continuity first so you never replace a panel unnecessarily.",
  },
  {
    id: "motherboard-repair",
    name: "Motherboard Repair",
    short: "Motherboard",
    sub: "Main PCB & IC",
    category: "Core Circuit",
    image: motherboardRepairImg,
    options: ["LED / LCD Board", "Android / Smart Board", "4K Mainboard"],
    tagline: "Component-level diagnosis, repair and board replacement for supported models.",
    description:
      "From dead logic rails and corrupted memory ICs to overheating processors, our technicians diagnose mainboard faults at component level before considering a full board replacement.",
    checks: [
      "DC-DC buck converter & standby rail diagnostics",
      "Processor, eMMC memory & regulator checks",
      "Signal path & peripheral controller testing",
    ],
    symptoms: "TV stuck on brand logo, random restarts, no signal across all inputs, or unresponsive controls.",
    process: "We isolate shorted ICs or failed regulators on the mainboard first, and only recommend full board replacement if required.",
  },
  {
    id: "power-board",
    name: "Power Board Repair",
    short: "Power Board",
    sub: "SMPS & Voltage",
    category: "Power Supply",
    image: powerBoardImg,
    options: ["Internal SMPS", "External Power Brick", "Surge / Voltage Fault"],
    tagline: "Power and voltage testing for TVs that will not start, restart or switch off.",
    description:
      "Voltage spikes and worn capacitors frequently trip TV power supplies. We test primary and secondary SMPS stages to restore stable, safe power delivery.",
    checks: [
      "Primary bridge, MOSFET & fuse protection check",
      "Secondary standby & main 12V/24V rail load test",
      "Bulged capacitor & surge damage inspection",
    ],
    symptoms: "TV won’t turn on, blinking red standby light, clicking sound, or shuts off automatically after a few minutes.",
    process: "We test output rails under load, replace stressed power components and verify thermal stability.",
  },
  {
    id: "hdmi-port",
    name: "HDMI Port Repair",
    short: "HDMI & Ports",
    sub: "Socket & Signal",
    category: "Connectivity",
    image: hdmiPortImg,
    options: ["HDMI / eARC Port", "USB / AV Input", "Multiple Ports"],
    tagline: "Port, connection and signal repair for consoles, laptops and set-top boxes.",
    description:
      "Loose HDMI sockets, bent pins or surge-damaged ESD protection lines stop set-top boxes, Fire Sticks and gaming consoles from showing a signal.",
    checks: [
      "HDMI socket pin & PCB pad micro-inspection",
      "ESD diode & TMDS signal line continuity test",
      "ARC / eARC handshake & resolution verification",
    ],
    symptoms: "“No Signal” message, flickering when cable moves, loose HDMI slot, or soundbar ARC not detecting.",
    process: "We clean, re-solder or replace damaged sockets and test with external video sources before finishing.",
  },
  {
    id: "audio-sound",
    name: "Audio & Sound",
    short: "Sound & Audio",
    sub: "Speaker & Amp",
    category: "Sound System",
    image: audioSoundImg,
    options: ["Built-in Speakers", "Audio IC Circuit", "ARC / Optical Out"],
    tagline: "Diagnosis of speakers, circuits, distorted sound and intermittent audio.",
    description:
      "Buzzing enclosures, blown speaker cones or silent audio amplifier ICs can turn a great picture into a frustrating watch. We test both speakers and the audio output stage.",
    checks: [
      "Left & right speaker driver impedance testing",
      "Audio amplifier IC & mute circuit check",
      "Headphone, optical & HDMI ARC output check",
    ],
    symptoms: "No sound at full volume, crackling or rattling speakers, sudden muting, or one-side audio loss.",
    process: "We verify whether the fault is in the speaker units or mainboard audio stage and restore clean sound output.",
  },
  {
    id: "smart-software",
    name: "Smart TV Software",
    short: "Smart OS",
    sub: "Apps & Firmware",
    category: "Software Care",
    image: smartSoftwareImg,
    options: ["Android / Google TV", "webOS / Tizen", "Other Smart OS"],
    tagline: "Help with freezes, restarts, slow operation, apps and system configuration.",
    description:
      "When streaming apps crash, storage fills up or firmware updates hang mid-boot, we restore smooth Smart TV performance and clean app configuration.",
    checks: [
      "Firmware stability & storage health check",
      "Boot-loop & OS crash recovery assessment",
      "Streaming app & system settings optimization",
    ],
    symptoms: "Slow menus, YouTube/Netflix crashing, stuck on loading screen, or frequent software restarts.",
    process: "We diagnose memory/firmware corruption, restore clean system configuration and verify key streaming apps.",
  },
  {
    id: "wifi-network",
    name: "Wi-Fi & Network",
    short: "Wi-Fi & BT",
    sub: "Wireless Sync",
    category: "Connectivity",
    image: wifiNetworkImg,
    options: ["Wi-Fi Module", "Bluetooth Remote", "LAN / Casting"],
    tagline: "Connectivity troubleshooting for streaming apps and online services.",
    description:
      "If your Smart TV keeps dropping Wi-Fi, cannot find nearby networks or refuses to pair with Bluetooth remotes and speakers, we inspect the wireless module and antenna leads.",
    checks: [
      "Internal Wi-Fi / Bluetooth card & antenna test",
      "2.4GHz / 5GHz signal & MAC detection check",
      "Bluetooth remote & screen casting verification",
    ],
    symptoms: "Wi-Fi toggle turning off by itself, frequent buffering, network not found, or Bluetooth remote disconnecting.",
    process: "We test wireless module voltage, antenna connectors and network settings to restore reliable connectivity.",
  },
  {
    id: "wall-mount",
    name: "Wall Mount & Install",
    short: "Wall Mount",
    sub: "Setup & Level",
    category: "Installation",
    image: wallMountImg,
    options: ["Fixed Wall Mount", "Swivel / Tilt Bracket", "Unmount & Relocate"],
    tagline: "Safe, level wall mounting, uninstallation and home setup.",
    description:
      "Proper bracket alignment and wall anchoring protect your display from stress and accidental drops. We handle mounting, cable routing and setup checkouts.",
    checks: [
      "Wall type & anchor load-bearing check",
      "Laser-level bracket alignment & VESA fit",
      "Port access & initial picture/sound check",
    ],
    symptoms: "New TV unboxing & mounting, shifting homes, tilting wall brackets, or switching from stand to wall mount.",
    process: "We align the bracket securely, mount the TV safely with proper fasteners and verify all connections.",
  },
  {
    id: "tv-inspection",
    name: "TV Inspection",
    short: "Inspection",
    sub: "Full Diagnosis",
    category: "Doorstep Check",
    image: tvInspectionImg,
    options: ["Home Visit Checkup", "Second Opinion", "Pre-Repair Assessment"],
    tagline: "Clear doorstep diagnosis before any repair begins.",
    description:
      "Not sure what went wrong with your TV? A technician visits your home to inspect the symptoms, test key boards safely and explain your repair options clearly.",
    checks: [
      "Symptom check & safe visual/electrical inspection",
      "Identification of the likely faulty subsystem",
      "Clear explanation of repair feasibility & next steps",
    ],
    symptoms: "Any unknown TV issue, sudden shutdown, unusual smell/sound, or when you want an honest assessment first.",
    process: "We diagnose the root cause at your doorstep and proceed with repair only after your approval.",
  },
];

export type TVServiceShelfProps = {
  services?: TVServiceItem[];
  phone?: string;
  waLink: (service?: string) => string;
  highlightedId?: string | null;
  className?: string;
  children?: ReactNode;
};

const SPRING = { type: "spring" as const, bounce: 0, duration: 0.55 };

function useMediaQuery(query: string, defaultMatches = true) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : defaultMatches,
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function chunkItems<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function TVServiceShelf({
  services = TV_SERVICES,
  phone = "+918309312270",
  waLink: _waLink,
  highlightedId,
  className,
  children,
}: TVServiceShelfProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isTabletUp = useMediaQuery("(min-width: 640px)", true);
  const perRow = isTabletUp ? 4 : 2;
  const rows = chunkItems(services, perRow);
  const open = services.find((s) => s.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  return (
    <div className={cn("relative w-full bg-white text-[#142b2b]", className)}>
      <LayoutGroup>
        <div className="w-full pt-4 sm:pt-8">
          {rows.map((row, r) => (
            <div
              key={`${perRow}-${r}`}
              aria-label={
                isTabletUp
                  ? ["Display & Picture", "Core Electronics & Power", "Smart TV & Setup"][r] ?? `Services row ${r + 1}`
                  : `Services shelf ${r + 1}`
              }
              className="relative mb-10 last:mb-0 sm:mb-12"
            >
              <div className="relative z-10 grid grid-cols-2 items-end gap-4 px-2 sm:grid-cols-4 sm:gap-5 sm:px-4 md:gap-8 md:px-8">
                {row.map((s) => (
                  <div key={s.id} className="flex flex-col items-center">
                    {openId === s.id ? (
                      <div className="aspect-[3/4] w-full max-w-[170px]" />
                    ) : (
                      <motion.button
                        layoutId={`tv-service-${s.id}`}
                        type="button"
                        onClick={() => setOpenId(s.id)}
                        aria-label={`${s.name} — ${s.category}`}
                        transition={SPRING}
                        className={cn(
                          "group relative aspect-[3/4] w-full max-w-[170px] cursor-pointer overflow-hidden rounded-xl outline-none transition-transform duration-200 hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-[#102b2b]",
                          highlightedId === s.id && "ring-3 ring-[#ff5c3e] ring-offset-4 bg-[#fff8f6] shadow-[0_12px_30px_rgba(255,92,62,0.22)]"
                        )}
                      >
                        <img
                          src={s.image}
                          alt={s.name}
                          loading="lazy"
                          className="size-full object-contain object-bottom p-1 mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </motion.button>
                    )}
                  </div>
                ))}
              </div>

              {/* Floating white shelf: lit top, crisp front edge, soft shadow on the wall */}
              <div aria-hidden className="relative -mt-[4px] h-[16px]">
                <div className="absolute inset-x-0 top-0 h-[8px] rounded-t-sm bg-[linear-gradient(to_bottom,#e2e5ea,#f9fafb)]" />
                <div className="absolute inset-x-0 top-[8px] h-[8px] rounded-b-sm bg-[linear-gradient(to_bottom,#ffffff,#e9ecf0)] shadow-[0_1px_0_rgba(0,0,0,0.06)]" />
                <div className="absolute inset-x-[2%] top-[16px] h-[34px] bg-[radial-gradient(50%_100%_at_50%_0%,rgba(0,0,0,0.14),transparent)]" />
              </div>

              <div className="mt-5 grid grid-cols-2 items-stretch gap-4 px-2 sm:grid-cols-4 sm:gap-5 sm:px-4 md:gap-8 md:px-8">
                {row.map((s) => (
                  <div key={s.id} className="flex h-full flex-col items-center text-center">
                    <div className="font-display text-[13px] font-bold leading-tight text-[#142b2b] sm:text-[14px]">
                      {s.short}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#647271] sm:text-[12px]">{s.sub}</div>
                    <div className="mt-auto pt-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenId(s.id)}
                        aria-label={`View details for ${s.name}`}
                        className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#d8ddd5] bg-[#f8faf8] px-3.5 py-1.5 text-[11px] font-semibold text-[#142b2b] transition hover:border-[#123332] hover:bg-[#123332] hover:text-white focus-visible:outline-2 focus-visible:outline-[#102b2b] sm:text-[12px]"
                      >
                        View details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {open && (
            <ServiceDetailModal
              key={open.id}
              s={open}
              phone={phone}
              onClose={() => setOpenId(null)}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
      {children}
    </div>
  );
}

function ServiceDetailModal({
  s,
  phone,
  onClose,
}: {
  s: TVServiceItem;
  phone: string;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const tilt = useMotionValue(0);
  const rotateY = useTransform(tilt, (v) => Math.max(-28, Math.min(28, v * 28)));
  const scaleX = useTransform(tilt, (v) => 1 - Math.min(0.08, Math.abs(v) * 0.08));
  const [selectedOption, setSelectedOption] = useState(s.options[0]);
  const [section, setSection] = useState<string | null>("What we check");
  const [bookingOpen, setBookingOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const drag = useRef<{ x: number; v: number; samples: { x: number; t: number }[] } | null>(null);

  useEffect(() => {
    if (!bookingOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setBookingOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc, true);
    return () => window.removeEventListener("keydown", onEsc, true);
  }, [bookingOpen]);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    if (reduce) return;
    tilt.set(-0.55);
    const c = animate(tilt, 0, { type: "spring", bounce: 0.15, duration: 0.9, delay: 0.08 });
    return () => c.stop();
  }, [tilt, reduce]);

  // Drag to tilt & inspect: 1:1 while held, then settle smoothly back facing front
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    tilt.stop();
    drag.current = { x: e.clientX, v: tilt.get(), samples: [{ x: e.clientX, t: e.timeStamp }] };
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    tilt.set(Math.max(-1, Math.min(1, d.v + (e.clientX - d.x) / 180)));
    d.samples.push({ x: e.clientX, t: e.timeStamp });
    if (d.samples.length > 5) d.samples.shift();
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const vx = last.t > first.t ? ((last.x - first.x) / (last.t - first.t)) * 1000 : 0;
    animate(tilt, 0, { type: "spring", bounce: 0.12, duration: 0.85, velocity: vx / 220 });
  };

  const sections: [string, ReactNode][] = [
    [
      "What we check",
      <ul key="c" className="list-disc space-y-1.5 pl-5">
        {s.checks.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>,
    ],
    ["Common symptoms", <p key="sym">{s.symptoms}</p>],
    ["How we repair", <p key="proc">{s.process}</p>],
  ];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={s.name}
      className="fixed inset-0 z-50 overflow-y-auto text-[#142b2b]"
    >
      <motion.div
        className="fixed inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <div className="relative mx-auto grid min-h-full max-w-[1080px] grid-cols-1 items-center gap-8 px-4 pt-8 pb-24 sm:px-6 md:grid-cols-[1.05fr_1fr] md:gap-14 md:py-12">
        {/* Service photo moved from the shelf onto a studio pedestal */}
        <div
          className="relative flex flex-col items-center justify-center md:h-[calc(100dvh-7rem)]"
          style={{ perspective: 1000 }}
        >
          <motion.div
            layoutId={`tv-service-${s.id}`}
            transition={SPRING}
            className="relative z-10 aspect-[3/4] h-[36vh] max-w-[75vw] cursor-grab touch-none select-none active:cursor-grabbing sm:h-[42vh] sm:max-w-none md:h-[56vh]"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <motion.img
              src={s.image}
              alt={s.name}
              draggable={false}
              style={{ rotateY, scaleX }}
              className="pointer-events-none size-full object-contain object-bottom mix-blend-multiply"
            />
          </motion.div>
          <motion.div
            aria-hidden
            className="relative -mt-[1.5%] h-[18px] w-[86%] rounded-[3px] bg-[linear-gradient(to_bottom,#ffffff,#ececf0)] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <p className="mt-5 text-[12px] text-[#7a8683]">Drag to inspect</p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ ...SPRING, delay: 0.05 }}
          className="relative z-20"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-ml-1.5 mb-5 inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[15px] font-semibold text-[#142b2b] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-[#102b2b]"
          >
            <ChevronLeft className="size-4" strokeWidth={2.2} /> All services
          </button>

          <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#e54e34]">
            {s.category}
          </div>
          <h2 className="mt-1.5 font-display text-[clamp(30px,4vw,40px)] font-extrabold leading-[1.06] tracking-[-0.03em]">
            {s.name}
          </h2>
          <p className="mt-2.5 text-[18px] leading-snug text-[#526262]">{s.tagline}</p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#e9ece4] px-3.5 py-1.5 text-xs font-semibold text-[#15605c]">
            <CheckCircle2 className="size-4" />
            Clear diagnosis before any repair
          </div>

          <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.55] text-[#142b2b]/85">
            {s.description}
          </p>

          <fieldset className="mt-7">
            <legend className="mb-2.5 text-[15px] font-bold text-[#142b2b]">
              Select TV / service type
            </legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {s.options.map((opt) => {
                const on = selectedOption === opt;
                return (
                  <label
                    key={opt}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-xl border bg-white px-3 py-3 text-center text-[13px] font-semibold transition-[border-color,box-shadow] duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#102b2b]",
                      on
                        ? "border-[#102b2b] bg-[#102b2b] text-white shadow-sm"
                        : "border-[#d8ddd5] text-[#142b2b] hover:border-[#8f9995]",
                    )}
                  >
                    <input
                      type="radio"
                      name="tv-option"
                      value={opt}
                      checked={on}
                      onChange={() => setSelectedOption(opt)}
                      className="sr-only"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#ff5c3e] px-6 text-[15px] font-bold text-white shadow-sm transition-[background-color,transform] duration-100 hover:bg-[#e54e34] active:scale-[0.98] sm:flex-1"
            >
              <CalendarCheck className="size-4" />
              Book Now
            </button>
            <a
              href="#book"
              onClick={onClose}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-[#c9d1c4] bg-white px-6 text-[15px] font-bold text-[#142b2b] transition hover:border-[#123332]"
            >
              Request visit
              <ArrowRight className="size-4" />
            </a>
          </div>

          <dl className="mt-6 grid gap-1.5 text-[13px] leading-snug">
            <div className="flex gap-2">
              <dt className="font-bold text-[#142b2b]">Doorstep service:</dt>
              <dd className="text-[#526262]">L.B.Nagar, Hyderabad</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-bold text-[#142b2b]">Approach:</dt>
              <dd className="text-[#526262]">Repair-first, approved by you before work begins</dd>
            </div>
          </dl>

          <div className="mt-7 border-t border-[#d8ddd5]">
            {sections.map(([title, body]) => {
              const isOpen = section === title;
              return (
                <div key={title} className="border-b border-[#d8ddd5]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setSection(isOpen ? null : title)}
                    className="flex w-full items-center justify-between py-4 text-left text-[16px] font-bold text-[#142b2b] focus-visible:outline-2 focus-visible:outline-[#102b2b]"
                  >
                    {title}
                    <ChevronDown
                      className={cn(
                        "size-[18px] text-[#647271] transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={SPRING}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 text-[14px] leading-relaxed text-[#142b2b]/80">
                          {body}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
      <AnimatePresence>
        {bookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setBookingOpen(false);
            }}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#0c2524]/70 px-3 pt-6 pb-24 backdrop-blur-sm sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="w-full max-w-2xl"
            >
              <BookingForm
                phone={phone}
                selectedService={`${s.name} (${selectedOption})`}
                onClose={() => setBookingOpen(false)}
                idPrefix={`service-${s.id}`}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
