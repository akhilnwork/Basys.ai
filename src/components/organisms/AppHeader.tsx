import IconButton from "../atoms/IconButton";
import Link from "next/link";

type AppHeaderProps = {
  variant?: "queue" | "workspace";
};

const queueNav = [
  { label: "Case Queue", active: true, path: "/" },
];

export default function AppHeader({ variant = "queue" }: AppHeaderProps) {

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-main bg-bg-card px-6 py-3">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-fas border border-primary/20 bg-primary/10">
            <span className="material-symbols-outlined text-[20px] text-primary">
              clinical_notes
            </span>
          </div>
          <h1 className="text-base font-semibold tracking-tight text-white">
            FASLOG
            
          </h1>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {queueNav.map((item) => (
            <Link
              key={item.label}
              className={`rounded-fas px-4 py-2 text-sm font-medium transition-all ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-text-muted hover:bg-white/5 hover:text-white"
              }`}
              href={item.path || "#"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <IconButton
            icon="notifications"
            label="Notifications"
            className="rounded-fas p-2 text-text-muted hover:bg-white/5"
          />
          <IconButton
            icon="help_outline"
            label="Help"
            className="rounded-fas p-2 text-text-muted hover:bg-white/5"
          />
        </div>
        <div className="h-6 w-px bg-border-main" />
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-semibold text-white">Dr. Sarah Chen</p>
            <p className="text-[10px] text-text-muted">Lead Reviewer</p>
          </div>
          <div
            className="size-8 rounded-full border border-border-main bg-cover bg-center shadow-card"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJkhE5YeUx8pmmhhn5yakknEsJOl7XBY7-K8zGHktyxSXYUu7PJvTihx-pMXFwTkVYG74p9LZTIcTnvaaLLpIsqlXa7pMlUDdCuA9lyxzUFWKxPKPCFwWhoG-jeeGrfmfRQb9313_CIyG1JNCoKiN_xf70xKwmyESDFdpeQ_XgEA71ZI4Z7EP2uYyuCAW3dO0mOGKzV7IcEQbK5IQvFmON-Ij5t3cBQ99QTOO3cBHAic1Oq0XPHLeWkomtojTJV_b9v0-PaZK2KUs')",
            }}
          />
        </div>
      </div>
    </header>
  );
}
