import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { site } from "@/content/site";

const icons = { email: Mail, linkedin: FaLinkedin, github: FaGithub };

export function ContactLinks({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className={detailed ? "flex flex-col gap-4" : "flex flex-wrap gap-3"}>
      {site.contacts.map(({ id, label, value, href }) => {
        const Icon = icons[id];
        const external = href.startsWith("http");
        return (
          <li key={id}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="press flex items-center gap-3 py-2 hover:text-accent"
            >
              <Icon size={20} aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{label}</span>
                {detailed && <span className="block text-xs break-all text-muted">{value}</span>}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
