import { socialLinks } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8" role="contentinfo">
      <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-meta">
          &copy; {new Date().getFullYear()} Abhishek Verma
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map((link, index) => (
            <span key={link.name} className="flex items-center gap-4">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-meta hover:text-accent transition-colors duration-400"
              >
                {link.name}
              </a>
              {index < socialLinks.length - 1 && (
                <span className="text-text-muted/40" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
