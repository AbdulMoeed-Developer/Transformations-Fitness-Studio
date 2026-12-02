export default function Button({ href, variant = "solid", className = "", children, ...rest }) {
  const base = "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold transition-colors duration-200 w-full sm:w-auto";
  const styles = {
    solid: "bg-brass text-ink hover:bg-chalk",
    outline: "border border-chalk/40 text-chalk hover:border-brass hover:text-brass",
  };
  return <a href={href} className={`${base} ${styles[variant]} ${className}`} {...rest}>{children}</a>;
}
