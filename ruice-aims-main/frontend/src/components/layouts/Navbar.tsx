import Link from "next/link";
import { NAVBAR_LINKS } from "@/constants";

const Navbar = () => {
  return (
    <nav className="hidden lg:flex items-center gap-6">
      {NAVBAR_LINKS.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          className="text-white hover:text-blue-200 text-sm font-medium transition-colors duration-200"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
