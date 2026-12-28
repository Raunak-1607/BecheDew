import PageFade from "@/components/motion/PageFade";

// Next.js renders a template again for each section, so the page can fade in.
const Template = ({ children }: { children: React.ReactNode }) => (
  <PageFade className="flex flex-1 flex-col">{children}</PageFade>
);

export default Template;
