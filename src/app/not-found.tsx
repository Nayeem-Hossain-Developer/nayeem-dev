import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center px-4 py-32">
      <div className="text-center">
        <p className="font-display text-[7rem] font-semibold leading-none text-gradient sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-fg sm:text-3xl">
          This page drifted out of orbit.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          The link you followed no longer exists. Let&rsquo;s get you back to the main experience.
        </p>
        <div className="mt-9 flex justify-center">
          <ButtonLink href="/" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
