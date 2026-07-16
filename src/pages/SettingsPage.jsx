import { useState } from "react";

function Toggle({ label, description, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)]">{label}</p>
        {description && <p className="text-xs text-[var(--text-muted)] mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`shrink-0 w-11 h-6 rounded-full relative transition-colors duration-200 ${
          on ? "bg-[var(--accent-indigo)]" : "bg-slate-200"
        }`}
        aria-pressed={on}
        aria-label={label}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
            on ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

function Field({ label, defaultValue, type = "text" }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-[var(--text-muted)] mb-1.5 block">{label}</span>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border)] bg-[var(--bg-app)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-indigo)]/30"
      />
    </label>
  );
}

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
      {/* Profile */}
      <div className="lg:col-span-2 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 sm:p-6">
        <h3 className="font-display font-semibold text-[var(--text-primary)] mb-1">Profile</h3>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-5">
          Update your personal information.
        </p>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[var(--accent-indigo)] text-white font-display font-semibold text-xl flex items-center justify-center">
            S
          </div>
          <div>
            <button className="text-sm font-medium px-3.5 py-2 rounded-lg border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--bg-app)]">
              Change photo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <Field label="Full name" defaultValue="Srav" />
          <Field label="Email address" defaultValue="srav@pulse.app" type="email" />
          <Field label="Role" defaultValue="Admin" />
          <Field label="Phone" defaultValue="+91 90000 00000" />
        </div>

        <button className="mt-6 px-4 py-2.5 rounded-lg bg-[var(--accent-indigo)] text-white text-sm font-medium">
          Save changes
        </button>
      </div>

      {/* Appearance + Notifications */}
      <div className="flex flex-col gap-5 sm:gap-6">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 sm:p-6">
          <h3 className="font-display font-semibold text-[var(--text-primary)] mb-1">Appearance</h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-4">Choose how Pulse looks.</p>
          <div className="flex gap-2">
            {["light", "dark"].map((mode) => (
              <button
                key={mode}
                onClick={() => setTheme(mode)}
                className={`flex-1 capitalize text-sm font-medium py-2 rounded-lg border transition-colors ${
                  theme === mode
                    ? "bg-[var(--accent-indigo)] text-white border-[var(--accent-indigo)]"
                    : "border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--bg-app)]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 sm:p-6">
          <h3 className="font-display font-semibold text-[var(--text-primary)] mb-1">Notifications</h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-2">
            Manage how you're notified.
          </p>
          <div className="divide-y divide-[var(--border)]">
            <Toggle label="Email alerts" description="Order and revenue updates" defaultOn />
            <Toggle label="Push notifications" description="Real-time on this device" defaultOn />
            <Toggle label="Weekly summary" description="Sunday performance digest" />
          </div>
        </div>
      </div>
    </div>
  );
}
