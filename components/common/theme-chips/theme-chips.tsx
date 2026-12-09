import { Moon, Sun } from "lucide-react";

const CHIPS = [
  { label: "Light Mode", icon: Sun, className: "bg-white/50" },
  { label: "Dark Mode", icon: Moon, className: "bg-white/20" },
];

export default function ThemeChips() {
  return (
    <div className="mb-6 flex justify-center gap-2 md:mb-8 md:justify-start">
      {CHIPS.map(({ label, icon: Icon, className }) => (
        <div
          key={label}
          className={`flex flex-col gap-2 rounded-2xl border-b-4 border-white/40 px-4 py-3 text-white backdrop-blur-sm md:px-6 ${className}`}
        >
          <Icon className="size-4 md:size-6" aria-hidden />
          <p className="text-xs text-white/75 md:text-sm">{label}</p>
        </div>
      ))}
    </div>
  );
}