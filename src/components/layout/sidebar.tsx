"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookCopy, Bot, Home, LineChart, LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useUserProgress } from "@/hooks/use-user-progress";

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

export function AppSidebar() {
  const pathname = usePathname();
  const { userName } = useUserProgress();
  const isActive = (path: string) => pathname === path || (path !== '/dashboard' && pathname.startsWith(path));

  const navItems = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/dashboard/subjects", icon: BookCopy, label: "Subjects" },
    { href: "/dashboard/progress", icon: LineChart, label: "Progress" },
    { href: "/dashboard/profile", icon: User, label: "Profile" },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
            <Bot size={32} className="text-primary"/>
            <h1 className="text-2xl font-semibold font-headline">EduVerse AR</h1>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1 px-4">
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} passHref>
              <SidebarMenuButton isActive={isActive(item.href)} tooltip={item.label}>
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter className="p-4">
          <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                  {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userName} />}
                  <AvatarFallback>{userName.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                  <span className="text-sm font-semibold">{userName}</span>
                  <span className="text-xs text-muted-foreground">Student</span>
              </div>
          </div>
      </SidebarFooter>
    </Sidebar>
  );
}
