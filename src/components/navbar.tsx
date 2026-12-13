"use client";
export const instant = false;
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User, X } from "lucide-react";
import { cn } from "cn";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Add Destination", href: "/add-destination" },
  { label: "My Bookings", href: "/my-bookings" },
];

export function Navbar() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="relative z-50 bg-white">
      <div className="relative flex h-16 items-center justify-between px-4 sm:px-5">
        <nav aria-label="Main" className="hidden h-full items-center md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "flex h-full items-center px-4 text-xs font-semibold transition-colors",
                isActive(link.href)
                  ? "bg-[#1BA7C4] text-white"
                  : "text-zinc-800 hover:bg-zinc-100 hover:text-[#1BA7C4]",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex size-9 items-center justify-center rounded-md text-zinc-800 transition-colors hover:bg-zinc-100 md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold tracking-tight text-[#1BA7C4] sm:text-2xl"
        >
          Wanderlast
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/profile"
            onClick={() => setOpen(false)}
            className="hidden items-center gap-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:text-[#1BA7C4] sm:flex"
          >
            <User className="size-3.5" strokeWidth={2.5} />
            Profile
          </Link>

          {user ? (
            <Popover>
              <PopoverTrigger
              nativeButton={false}
                render={
                  <Avatar>
                    <AvatarImage
                      referrerPolicy="no-referrer"
                      src={user?.image || ""}
                    />
                    <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                }
              />
              <PopoverContent align="start">
                <PopoverHeader>
                  <PopoverTitle> {user?.name || "Guest User"}</PopoverTitle>
                  <PopoverDescription>
                    {user?.email && (
                      <span className="text-xs text-zinc-500">{user.email}</span>
                    )}
                    <Button variant="destructive" onClick={handleSignOut}>
                      Sign Out
                    </Button>
                  </PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-zinc-800 transition-colors hover:text-[#1BA7C4]"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-zinc-800 transition-colors hover:text-[#1BA7C4]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-t border-zinc-200 bg-white px-4 py-3 shadow-xl md:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-md px-4 py-3 text-sm font-semibold transition-colors",
                  isActive(link.href)
                    ? "bg-[#1BA7C4] text-white"
                    : "text-zinc-800 hover:bg-zinc-100",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-md border-t border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 sm:hidden"
            >
              <User className="size-4" strokeWidth={2.5} />
              Profile
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
