import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { to: "/#ai", label: "AI polish" },
  { to: "/#templates", label: "Templates" },
  { to: "/#how", label: "How it works" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 xl:px-0">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-4 w-4 text-primary-foreground" />
          </span>
          JobFlow
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="rounded-xl px-5">
              <Link to="/builder">Build my resume</Link>
            </Button>
          </div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Main" className="flex flex-col gap-1 border-t border-border bg-background px-4 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="py-3 font-medium" onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Button asChild className="mt-2 h-11 rounded-xl">
            <Link to="/builder">Build my resume</Link>
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
