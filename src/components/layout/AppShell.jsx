"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, Kanban, Menu, Plus } from "lucide-react";
import { useTaskBoard } from "@/context/TaskBoardContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

function SidebarContent({ onNavigate }) {
  const pathname = usePathname();
  const { projects } = useTaskBoard();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard, active: pathname === "/" },
    { href: "/projects", label: "Projects", icon: FolderKanban, active: pathname.startsWith("/projects") },
  ];

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-zinc-200 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
          <Kanban className="h-4 w-4" />
        </div>
        <span className="text-base font-semibold tracking-tight text-zinc-950">TaskBoard</span>
      </div>

      {/* Main Nav Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ href, label, icon: Icon, active }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-zinc-100 text-zinc-950"
                : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
            {label === "Projects" && (
              <span className="ml-auto rounded-md bg-zinc-100 px-1.5 py-0.5 text-xs font-medium text-zinc-600">
                {projects.length}
              </span>
            )}
          </Link>
        ))}

        {/* Quick Links to Project Boards */}
        <div className="px-3 pb-1 pt-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            Workspace Boards
          </p>
        </div>
        <div className="space-y-0.5">
          {projects.map((project) => {
            const isCurrent = pathname === `/projects/${project.id}`;
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                onClick={onNavigate}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isCurrent
                    ? "bg-zinc-100 font-medium text-zinc-950"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                }`}
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isCurrent ? "bg-zinc-900" : "bg-zinc-300"}`} />
                <span className="truncate">{project.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Quick Action */}
      <div className="border-t border-zinc-200 p-3">
        <Button asChild className="w-full bg-zinc-900 text-white hover:bg-zinc-800">
          <Link href="/projects?new=true" onClick={onNavigate}>
            <Plus className="mr-1.5 h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>
    </div>
  );
}

export default function AppShell({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
    
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-zinc-200 md:block">
        <Suspense fallback={null}>
          <SidebarContent onNavigate={() => {}} />
        </Suspense>
      </aside>
      
      <div className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white px-4 md:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5 text-zinc-700" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <Suspense fallback={null}>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </Suspense>
          </SheetContent>
        </Sheet>
        <span className="text-sm font-semibold text-zinc-950">TaskBoard</span>
      </div>

      {/* Main Content Area */}
      <div className="md:pl-60">
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}