import Link from "next/link";
import { Button } from "../ui/button";
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm">
      <Link href="/">
        <h1 className="text-2xl font-bold text-primary">Cimma</h1>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
