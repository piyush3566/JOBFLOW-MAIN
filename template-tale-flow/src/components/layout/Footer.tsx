import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  { to: "/#ai", label: "AI polish" },
  { to: "/#templates", label: "Templates" },
  { to: "/#how", label: "How it works" },
  { to: "/privacy", label: "Privacy" },
];

const Footer = () => (
  <footer className="border-t border-border px-4 py-10">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
          <FileText className="h-3.5 w-3.5 text-primary-foreground" />
        </span>
        JobFlow
      </Link>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="transition-colors hover:text-foreground">{l.label}</Link>
        ))}
      </nav>
      <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} JobFlow</p>
    </div>
  </footer>
);

export default Footer;
