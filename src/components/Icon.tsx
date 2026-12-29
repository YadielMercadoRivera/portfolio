type IconProps = { src: string; className?: string };

/** Decorative icon image; the text or label beside it carries the meaning. */
const Icon = ({ src, className = "w-6 h-6" }: IconProps) => (
  <img src={src} alt="" className={`shrink-0 ${className}`} />
);

export default Icon;
