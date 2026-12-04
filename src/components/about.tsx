import Image from "next/image";
import type { Dictionary } from "@/content/types";
import { CheckIcon } from "./icons";
import { Section } from "./section";

export function About({ dict, number }: { dict: Dictionary; number: string }) {
  const { about } = dict;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <Section id="about" number={number} heading={about.heading}>
      <div className="flow-root">
        <div className="mb-5 w-full max-w-[15rem] overflow-hidden rounded-[1.35rem] border border-line bg-surface shadow-[0_18px_45px_-32px_rgba(21,35,28,0.5)] sm:float-right sm:mb-4 sm:ml-5 sm:w-44">
          <Image
            src={`${basePath}/images/behnaz-didehvar.jpg`}
            alt={dict.hero.name}
            width={1199}
            height={1312}
            priority
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>

        <div className="space-y-5">
          {about.body.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? "max-w-[62ch] text-lg leading-8 text-ink/85"
                  : "max-w-[62ch] leading-8 text-muted"
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-3">
        {about.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="eyebrow">{fact.label}</dt>
            <dd className="mt-2 text-sm">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <h3 className="eyebrow">{about.interests.label}</h3>

        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {about.interests.groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold">{group.title}</h4>
              <ul className="mt-2 space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-ink/80"
                  >
                    <CheckIcon className="size-3.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
