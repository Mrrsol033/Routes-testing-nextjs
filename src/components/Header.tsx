"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="p-4 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Logo
        </Link>
        <nav className="flex gap-4">
          {pathname !== "/login" && (
            <Link href="/login">
              <Button>Login</Button>
            </Link>
          )}
          {pathname !== "/signup" && (
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
