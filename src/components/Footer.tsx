import Link from "next/link";
import { footerNav, site } from "@/content/site";
import { ContactLinks } from "./ContactLinks";
import { container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className={`${container} flex flex-col gap-6`}>
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="mt-1 max-w-md text-sm text-muted">{site.description}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {footerNav.map((item) => (
            <li key={item.href}><Link href={item.href} className="hover:text-accent">{item.label}</Link></li>
          ))}
        </ul>
        <ContactLinks />
        <p className="text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
