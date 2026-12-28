import Link from "next/link";

export type LegalSection = {
  id: string;
  title: string;
  points: string[];
};

type LegalPageProps = {
  label: string;
  title: string;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
};

const LegalPage = ({
  label,
  title,
  description,
  updatedAt,
  sections,
}: LegalPageProps) => (
  <section className="w-full flex-1 bg-[#F8FAFC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-[#E6F5F3] px-3 py-1 text-[11.5px] font-bold tracking-wide text-[#0D7A6F] uppercase">
          {label}
        </span>
        <h1 className="mt-4 text-[30px] font-extrabold tracking-tight text-[#0F172A] sm:text-[40px]">
          {title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
          {description}
        </p>
        <p className="mt-2 text-[13px] text-[#64748B]">
          Last updated: {updatedAt}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <nav
          aria-label="On this page"
          className="h-fit rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-4"
        >
          <h2 className="text-[14px] font-bold text-[#0F172A]">On this page</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-[13.5px] text-[#64748B]">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="font-medium text-[#475569] transition-colors hover:text-[#0D7A6F]"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-[18px] font-bold text-[#0F172A]">
                {index + 1}. {section.title}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-[#475569]">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}

          <p className="border-t border-[#E2E8F0] pt-6 text-[14.5px] text-[#475569]">
            Questions? Reach us through the{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#0D7A6F] hover:underline"
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default LegalPage;
