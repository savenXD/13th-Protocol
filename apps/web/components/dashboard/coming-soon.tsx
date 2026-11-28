/** Placeholder body for a screen that is in the plan but not built yet. Replace it when the feature lands. */
export function ComingSoon({ title, planIds, children }: { title: string; planIds: string; children?: React.ReactNode }) {
  return (
    <div className="w-full max-w-3xl px-6 py-8">
      <h1 className="font-brand text-3xl font-bold tracking-[-0.03em]">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Coming soon · plan {planIds} in <code>STREET_WOLF_FINAL_PLAN.md</code>
      </p>
      {children}
    </div>
  );
}
