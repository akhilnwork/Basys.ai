import IconButton from "../atoms/IconButton";

type AppHeaderProps = {
  variant: "queue" | "workspace";
};

const queueNav = [
  { label: "Dashboard", active: true },
  { label: "Worklists", active: false },
  { label: "Analytics", active: false },
  { label: "Settings", active: false },
];

const workspaceNav = [
  { label: "Queue" },
  { label: "Analytics" },
  { label: "Settings" },
];

export default function AppHeader({ variant }: AppHeaderProps) {
  if (variant === "workspace") {
    return (
      <header className="flex items-center justify-between border-b border-fas-border bg-fas-bg px-6 py-3">
        <div className="flex items-center gap-4 text-white">
          <div className="size-6 text-fas-teal">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="text-base font-semibold uppercase tracking-tight">
            FASLOG{" "}
            <span className="ml-1 font-normal text-fas-text-muted">
              Clinical Review
            </span>
          </h2>
        </div>
        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-6 text-sm font-medium">
            {workspaceNav.map((item) => (
              <a
                key={item.label}
                className="text-fas-text-muted transition-colors hover:text-fas-teal"
                href="#"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="h-6 w-px bg-fas-border" />
          <div className="flex gap-1">
            <IconButton
              icon="notifications"
              label="Notifications"
              className="h-9 w-9 rounded-fas text-fas-text-muted hover:bg-fas-card hover:text-fas-teal"
            />
            <IconButton
              icon="search"
              label="Search"
              className="h-9 w-9 rounded-fas text-fas-text-muted hover:bg-fas-card hover:text-fas-teal"
            />
          </div>
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right">
              <p className="text-xs font-semibold text-white">Dr. Sarah Chen</p>
              <p className="text-[10px] text-fas-text-muted">
                Medical Director
              </p>
            </div>
            <div
              className="size-8 rounded-full border border-fas-border bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBauhPs4HTJ6HOWd2HuqQ-uYmp6758Rx9qrv3DFxWLqAAXmU27eK7qwChu15fzs3AQMam05970Ue74x2ztEOkvvrIQqCghL4VOfpDB6bCBwZuLtCMO8xfa9IsSmsDs0oiGtevwu-sXE2Y3yib2NoXHyvYkQ5_Pqrm2ZmVuXbu7VG6OYaOB3VKopZscS3s3W64R32rrz9yu0Z2TOgpw-InXnKrqfGsw0SJrhB8dlUyqANWYxhvZO_I4I_Jvv_vsIb2RFlwDORsJhEzk')",
              }}
            />
          </div>
        </div>
      </header>
    );
  }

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
            FASLOG{" "}
            <span className="font-normal text-text-muted">Workbench</span>
          </h1>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {queueNav.map((item) => (
            <a
              key={item.label}
              className={`rounded-fas px-4 py-2 text-sm font-medium transition-all ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-text-muted hover:bg-white/5 hover:text-white"
              }`}
              href="#"
            >
              {item.label}
            </a>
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
