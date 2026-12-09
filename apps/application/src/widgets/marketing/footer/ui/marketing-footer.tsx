import { getYear } from "date-fns";
import Link from "next/link";

import { Separator } from "@/shared/ui/separator";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
} from "@/shared/ui/social-icons";

const FOOTER_LINKS = [
  {
    links: [
      { href: "#features", name: "Можливості" },
      { href: "#how-it-works", name: "Як це працює" },
      { href: "#pricing", name: "Тарифи" },
      { href: "#contact", name: "Контакти" },
    ],
    title: "Продукт",
  },
] as const;

const SOCIAL_LINKS = [
  { href: "https://facebook.com", icon: FacebookIcon, label: "Facebook" },
  { href: "https://instagram.com", icon: InstagramIcon, label: "Instagram" },
  { href: "https://twitter.com", icon: TwitterIcon, label: "Twitter" },
] as const;

const CURRENT_YEAR = getYear(new Date());

export function MarketingFooter() {
  return (
    <footer className="bg-muted/30 border-t py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold tracking-tight">
                TableReserve
                <span className="text-primary">.com</span>
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm text-base leading-relaxed">
              Розумна система бронювання столів для вашого ресторану. Збільшуйте
              прибуток та керуйте закладом ефективно.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="bg-background hover:bg-primary hover:text-primary-foreground flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                >
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="space-y-6">
              <h4 className="text-foreground text-sm font-bold tracking-widest uppercase">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary text-base transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-16" />

        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            © {CURRENT_YEAR} TableReserve.com. Усі права захищені.
          </p>
          <p className="text-muted-foreground flex items-center gap-1 text-sm">
            Зроблено в Україні
          </p>
        </div>
      </div>
    </footer>
  );
}
