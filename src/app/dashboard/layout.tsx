import Link from 'next/link';
import Image from 'next/image';
import { Home, Users, Settings, PanelLeft, Mountain } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { diplomat } from '@/lib/data';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TooltipProvider>
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" className="h-auto p-1 text-inherit">
                <Link href="/" className="flex items-center gap-2">
                    <Mountain className="size-6 shrink-0" />
                    <span className="font-bold text-lg">DiplomacyAI</span>
                </Link>
              </Button>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard" tooltip="Dashboard">
                  <Home />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard" tooltip="Contacts">
                  <Users />
                  <span>Contacts</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton href="#" tooltip="Settings">
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                  <AvatarImage src={diplomat.avatarUrl} alt={diplomat.name} />
                  <AvatarFallback>{diplomat.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-sm">
                  <span className="font-semibold text-foreground">
                      {diplomat.name}
                  </span>
                  <span className="text-muted-foreground">{diplomat.title}</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1">
            <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
                <SidebarTrigger className="sm:hidden" />
                <div className="ml-auto flex items-center gap-2">
                    <ThemeToggle />
                </div>
            </header>
            <SidebarInset>{children}</SidebarInset>
        </div>
      </div>
    </SidebarProvider>
    </TooltipProvider>
  );
}
