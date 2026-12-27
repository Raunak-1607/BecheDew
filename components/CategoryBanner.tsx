type CategoryBannerProps = {
  label: string;
  title: string;
  description: string;
};

const CategoryBanner = ({ label, title, description }: CategoryBannerProps) => (
  <section className="w-full bg-[#0F172A] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <p className="text-[12.5px] font-bold tracking-wide text-[#38BDF8] uppercase">
        {label}
      </p>
      <h1 className="mt-2 text-[28px] font-extrabold tracking-tight break-words text-white sm:text-[34px]">
        {title}
      </h1>
      <p className="mt-2 text-[14.5px] text-[#94A3B8]">{description}</p>
    </div>
  </section>
);

export default CategoryBanner;
