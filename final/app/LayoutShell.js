"use client";

import { usePathname } from "next/navigation";

function GuestShell({ children }) {
  return (
    <>
      <header>Guest Header</header>
      <main>{children}</main>
      <footer>Guest Footer</footer>
    </>
  );
}

function CustomerShell({ children }) {
  return (
    <>
      <header>Customer Header</header>
      <main>{children}</main>
      <footer>Customer Footer</footer>
    </>
  );
}

export default function AppShell({ user, children }) {
  const pathname = usePathname();

  const isCustomerRoute = pathname.startsWith("/customer");

  const shouldUseCustomerShell = user?.role === "customer" && isCustomerRoute;

  if (shouldUseCustomerShell) {
    return <CustomerShell>{children}</CustomerShell>;
  }

  return <GuestShell>{children}</GuestShell>;
}
