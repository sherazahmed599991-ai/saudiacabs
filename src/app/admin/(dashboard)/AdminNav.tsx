"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ClipboardList, FileText, Receipt, FileCheck2, CalendarCheck } from "lucide-react";

const links = [
  { label: "Dashboard", href: "/admin", Icon: LayoutDashboard },
  { label: "Leads", href: "/admin/leads", Icon: ClipboardList },
  { label: "Confirmations", href: "/admin/confirmations", Icon: CalendarCheck },
  { label: "Quotations", href: "/admin/quotations", Icon: FileText },
  { label: "Invoices", href: "/admin/invoices", Icon: FileCheck2 },
  { label: "Receipts", href: "/admin/receipts", Icon: Receipt },
];

export default function AdminNav({ newLeads = 0 }: { newLeads?: number }) {
  const pathname = usePathname().replace(/(.)\/$/, "$1"); // trailingSlash is on

  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
      {links.map(({ label, href, Icon }) => {
        const isActive = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive ? "bg-primary/10 text-primary" : "text-muted hover:bg-surface hover:text-foreground"
            }`}
          >
            <Icon size={17} />
            {label}
            {href === "/admin/leads" && newLeads > 0 && (
              <span className="ml-auto rounded-full bg-amber-500 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white" aria-label={`${newLeads} new`}>
                {newLeads}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
