/* Icon Imports */
import BrandIcon from "../icons/BrandIcon";

export default function Brand() {
  return (
    <a href="/" className="flex items-center gap-x-2 ">
      <span className="p-1.5 rounded-lg bg-linear-to-r from-dracula-pink to-dracula-purple text-dracula-darker">
        <BrandIcon className="size-5" />
      </span>

      <span className="font-Space-Grotesk text-2xl lg:text-3xl">Ryan Cruse</span>
    </a>
  );
}
