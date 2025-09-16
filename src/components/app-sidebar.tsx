"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FileCode, LayoutDashboard, LogOut, PlusCircle, UserPlus } from "lucide-react";

export function AppSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const menuItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard />,
      active: pathname === "/dashboard",
      roles: ["user", "admin", "super-admin"],
    },
    {
      href: "/dashboard/admin/create-kpi",
      label: "Create KPI",
      icon: <PlusCircle />,
      active: pathname === "/dashboard/admin/create-kpi",
      roles: ["admin", "super-admin"],
    },
    {
      href: "/dashboard/admin/create-user",
      label: "Create User",
      icon: <UserPlus />,
      active: pathname === "/dashboard/admin/create-user",
      roles: ["super-admin"],
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <FileCode className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold text-sidebar-primary">KPI Hub</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map(
            (item) =>
              (user && item.roles.includes(user.role)) && (
                <SidebarMenuItem key={item.label}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton isActive={item.active}>
                      {item.icon}
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="flex items-center gap-2">
        {user && (
          <>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm text-sidebar-foreground">
              <span className="font-semibold">{user.name}</span>
              <span className="capitalize">{user.role}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
