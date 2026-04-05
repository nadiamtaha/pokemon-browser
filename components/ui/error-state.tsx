"use client";

import { FaExclamationTriangle } from "react-icons/fa";

type Props = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

export function ErrorState({ title, description, actionLabel, onAction }: Props) {
  return (
    <section className="surface-card mx-auto w-full max-w-2xl p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full  text-4xl">
        <FaExclamationTriangle className="h-6 w-6 text-yellow-500 " />
      </div>
      <h2 className="mt-5 text-2xl font-bold text-slate-950">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{description}</p>
      <button type="button" className="button-primary mt-6" onClick={onAction}>
        {actionLabel}
      </button>
    </section>
  );
}
