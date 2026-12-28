import PageFade from "@/components/motion/PageFade";

// Fades the page only. The sidebar and header stay still.
const Template = ({ children }: { children: React.ReactNode }) => (
  <PageFade>{children}</PageFade>
);

export default Template;
