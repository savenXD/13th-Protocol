"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NameStep } from "@/components/new-campaign/name-step";
import { PlatformsStep } from "@/components/new-campaign/platforms-step";
import { PurposeStep } from "@/components/new-campaign/purpose-step";
import { TeamStep } from "@/components/new-campaign/team-step";
import { Button } from "@/components/ui/button";
import { presetFor } from "@/lib/presets";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/lib/workspace";

// Steps in order. To add one: a component in components/new-campaign, an entry here, a branch below.
const STEPS = ["name", "purpose", "platforms", "team"] as const;
const WIDTH: Partial<Record<(typeof STEPS)[number], string>> = { platforms: "max-w-7xl" };

export default function NewCampaignPage() {
  const router = useRouter();
  const { ready, signedIn, addCampaign } = useWorkspace();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  // Google Maps scraping is the one live feature, so it starts picked.
  const [picked, setPicked] = useState<string[]>(["googlemaps:scrape"]);
  const [team, setTeam] = useState<string[]>([]);

  const current = STEPS[step];
  const canContinue = {
    name: name.trim().length > 0,
    purpose: purpose.trim().length > 0,
    platforms: picked.length > 0,
    team: true,
  }[current];

  function finish() {
    // The preset is derived from the platforms picked (kept on the campaign for older screens and filters).
    addCampaign({ name: name.trim(), purpose: purpose.trim(), preset: presetFor(picked), features: picked, team });
    router.push("/dashboard");
  }

  const next = () => (step === STEPS.length - 1 ? finish() : setStep(step + 1));
  if (!ready || !signedIn) return null;
  const width = WIDTH[current] ?? "max-w-xl";

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto flex gap-1.5">
        {STEPS.map((s, i) => (
          <span key={s} className={cn("h-1 w-10 rounded-full transition-colors", i <= step ? "bg-neutral-950" : "bg-neutral-200")} />
        ))}
      </div>

      <div className={cn("mx-auto w-full flex-1 px-6 py-14", width)}>
        {current === "name" && <NameStep name={name} setName={setName} onEnter={() => canContinue && next()} />}
        {current === "purpose" && <PurposeStep purpose={purpose} setPurpose={setPurpose} />}
        {current === "platforms" && <PlatformsStep picked={picked} setPicked={setPicked} />}
        {current === "team" && <TeamStep team={team} setTeam={setTeam} />}
      </div>

      <footer className="sticky bottom-0 border-t border-neutral-100 bg-white/90 backdrop-blur">
        <div className={cn("mx-auto flex w-full items-center justify-between px-6 py-4", width)}>
          {step > 0 ? (
            <button onClick={() => setStep(step - 1)} className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-950">
              <ArrowLeft className="size-4" /> Back
            </button>
          ) : (
            <span />
          )}
          <Button onClick={next} disabled={!canContinue}>
            {step === STEPS.length - 1 ? "Create campaign" : "Continue"}
          </Button>
        </div>
      </footer>
    </div>
  );
}
