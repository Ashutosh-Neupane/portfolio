"use client"

import { useState } from "react"

// Mirrors the real rules in nepal-civic: a high-priority grievance gives each
// office 48 hours, then moves up one level. The province is the last level.
const HOURS_PER_OFFICE = 48
const levels = [
  { name: "Ward", ne: "वडा", office: "ward office", fill: "bg-shoot" },
  { name: "Palika", ne: "पालिका", office: "Palika", fill: "bg-[#8abc5f]" },
  { name: "District", ne: "जिल्ला", office: "district", fill: "bg-[#69a457]" },
  { name: "Province", ne: "प्रदेश", office: "province", fill: "bg-paddy" },
]

export function Escalation() {
  const [step, setStep] = useState(0)
  const [resolved, setResolved] = useState(false)
  const top = step === levels.length - 1
  const hours = step * HOURS_PER_OFFICE

  const message = resolved
    ? `Fixed by the ${levels[step].office}${hours ? `, after ${hours} hours of missed deadlines` : " before its deadline"}. The citizen is asked to confirm.`
    : top
      ? `${hours} hours in, it has reached the province. There is no higher office to pass it to.`
      : step === 0
        ? `A water pipe has burst. The ward office has ${HOURS_PER_OFFICE} hours to fix it.`
        : `Deadline missed. It moved up to the ${levels[step].office}, which has ${HOURS_PER_OFFICE} hours.`

  return (
    <section aria-labelledby="demo-title">
      <div className="wrap flex flex-col gap-5 pb-2 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 id="demo-title" className="text-xl font-bold">
            Try it: what happens when nobody acts?
          </h2>
          <p aria-live="polite" className="mt-1 min-h-[3.5em]">
            {message}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {resolved ? (
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => {
                setStep(0)
                setResolved(false)
              }}
            >
              Report another
            </button>
          ) : (
            <>
              <button type="button" className="btn btn-solid" onClick={() => setResolved(true)}>
                Fix the pipe
              </button>
              <button type="button" className="btn btn-line" disabled={top} onClick={() => setStep(step + 1)}>
                Miss the deadline
              </button>
            </>
          )}
        </div>
      </div>

      <div className="relative pt-12">
        <div
          className={`marker absolute z-10 whitespace-nowrap rounded-t-md px-3 py-2 text-base leading-tight font-bold ${
            resolved ? "bg-white text-paddy" : step === 0 ? "bg-mustard text-ink" : "bg-brick text-white"
          }`}
          style={{ "--step": step } as React.CSSProperties}
          aria-hidden="true"
        >
          {resolved ? "Fixed" : "Burst pipe"}
        </div>
        <ol className="terraces">
          {levels.map((level, i) => (
            <li
              key={level.name}
              aria-current={i === step ? "step" : undefined}
              className={`terrace ${level.fill} px-3 pt-3 leading-tight sm:px-6 ${i === levels.length - 1 ? "text-white" : "text-ink"}`}
              style={{ "--step": i } as React.CSSProperties}
            >
              <span className="block text-base font-bold sm:text-2xl">{level.name}</span>
              <span lang="ne" className="block text-base sm:text-lg">
                {level.ne}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
