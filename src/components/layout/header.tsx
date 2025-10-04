"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

export function AppHeader() {
  const pathname = usePathname();
  
  const getTitle = () => {
    const segments = pathname.split('/').filter(Boolean);
    if(segments.length === 1) return "Dashboard";
    if(segments.length > 1) {
      const title = segments[1];
      return title.charAt(0).toUpperCase() + title.slice(1);
    }
    return "EduVerse AR";
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
       <div className="md:hidden">
         <SidebarTrigger />
       </div>
      <h1 className="text-xl font-semibold">{getTitle()}</h1>
    </header>
  );
}
