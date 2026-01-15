export default function WorkspaceViewer() {
  return (
    <section className="flex flex-1 flex-col border-r border-fas-border bg-fas-pane">
      <div className="flex items-center justify-between border-b border-fas-border bg-fas-pane px-4 py-2">
        <div className="flex items-center gap-1">
          {["zoom_in", "zoom_out"].map((icon) => (
            <button
              key={icon}
              className="p-2 text-fas-text-muted transition-colors hover:text-fas-teal"
            >
              <span className="material-symbols-outlined">{icon}</span>
            </button>
          ))}
          <div className="mx-1 h-4 w-px bg-fas-border" />
          <button className="p-2 text-fas-text-muted transition-colors hover:text-fas-teal">
            <span className="material-symbols-outlined text-[20px]">
              chevron_left
            </span>
          </button>
          <span className="px-2 text-xs font-medium text-fas-text-muted">
            Page 4 / 12
          </span>
          <button className="p-2 text-fas-text-muted transition-colors hover:text-fas-teal">
            <span className="material-symbols-outlined text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          {["download", "print"].map((icon) => (
            <button
              key={icon}
              className="p-2 text-fas-text-muted transition-colors hover:text-fas-teal"
            >
              <span className="material-symbols-outlined">{icon}</span>
            </button>
          ))}
          <button className="flex items-center gap-2 rounded-fas border border-fas-border px-3 py-1.5 text-xs font-semibold text-fas-text-muted transition-colors hover:bg-fas-card hover:text-white">
            <span className="material-symbols-outlined text-[16px]">
              logout
            </span>
            Exit
          </button>
        </div>
      </div>
      <div className="pdf-canvas custom-scrollbar flex-1 overflow-y-auto p-8">
        <div className="relative mx-auto h-[1200px] w-full max-w-2xl rounded-sm bg-white p-12 text-black shadow-2xl">
          <div className="mb-8 border-b-2 border-gray-100 pb-4">
            <h1 className="text-xl font-bold uppercase tracking-widest text-gray-800">
              Cardiology Associates
            </h1>
            <p className="text-xs text-gray-400">
              1200 Medical Center Way, Suite 400
            </p>
          </div>
          <div className="space-y-6 text-sm leading-relaxed text-gray-700">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-bold text-gray-900">Patient:</span> John
                Doe
              </div>
              <div>
                <span className="font-bold text-gray-900">DOB:</span> 05/12/1978
              </div>
              <div>
                <span className="font-bold text-gray-900">
                  Date of Service:
                </span>{" "}
                10/24/2023
              </div>
              <div>
                <span className="font-bold text-gray-900">Provider:</span> Dr.
                Sarah Chen
              </div>
            </div>
            <div className="mt-8">
              <h3 className="mb-2 border-b border-gray-100 pb-1 font-bold text-gray-900">
                Subjective:
              </h3>
              <p>
                Patient presents for follow-up of NYHA Class III heart failure.
                Reports persistent shortness of breath on minimal exertion. No
                recent hospitalizations.
              </p>
            </div>
            <div className="mt-6">
              <h3 className="mb-2 border-b border-gray-100 pb-1 font-bold text-gray-900">
                Assessment:
              </h3>
              <div className="inline rounded bg-[#2fe6d6]/20 p-1">
                <span className="border-b-2 border-[#2fe6d6] bg-[#2fe6d6]/10 px-1">
                  Congestive Heart Failure, Chronic Systolic
                </span>
              </div>
              <p className="mt-2">
                Recent echocardiogram (10/20/2023) demonstrated a significantly
                reduced
              </p>
              <div className="inline rounded bg-[#2fe6d6]/20 p-1">
                <span className="border-b-2 border-[#2fe6d6] bg-[#2fe6d6]/10 px-1">
                  Left Ventricular Ejection Fraction (LVEF) of 35%
                </span>
              </div>
              <p className="mt-2 text-gray-700">
                Patient has been on optimal medical therapy (OMT) including
                Beta-blockers, ACE inhibitors, and MRA for over 90 days. Despite
                OMT, symptoms remain
              </p>
              <div className="inline rounded bg-[#fbbf24]/30 p-1">
                <span className="border-b-2 border-[#fbbf24] bg-[#fbbf24]/10 px-1">
                  NYHA Class III symptoms persists.
                </span>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="mb-2 border-b border-gray-100 pb-1 font-bold text-gray-900">
                Plan:
              </h3>
              <p>
                Discussed ICD placement for primary prevention of SCD. Patient
                meets clinical criteria based on LVEF and NYHA classification.
              </p>
            </div>
          </div>
          <div className="absolute right-4 top-[400px] flex items-center">
            <div className="h-px w-8 bg-fas-teal" />
            <span className="whitespace-nowrap rounded-full bg-fas-teal px-2 py-0.5 text-[10px] font-bold text-fas-bg">
              Diagnosis Match
            </span>
          </div>
          <div className="absolute right-4 top-[500px] flex items-center">
            <div className="h-px w-8 bg-fas-teal" />
            <span className="whitespace-nowrap rounded-full bg-fas-teal px-2 py-0.5 text-[10px] font-bold text-fas-bg">
              LVEF: 35%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
