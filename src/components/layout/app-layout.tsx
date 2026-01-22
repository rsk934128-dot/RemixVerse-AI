'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Music, Video, Scissors, FileOutput, Bot, Home } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';

const navItems = [
  { href: '/', label: 'হোম', icon: Home },
  { href: '/mashup', label: 'AI মিউজিক ম্যাশআপ', icon: Music },
  { href: '/separator', label: 'অডিও সেপারেটর', icon: Scissors },
  { href: '/editor', label: 'অটো ভিডিও এডিটর', icon: Video },
  { href: '/exporter', label: 'ভিডিও এক্সপোর্টার', icon: FileOutput },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <div className="flex h-16 items-center gap-2 px-2">
              <Button asChild variant="ghost" size="icon" className="h-12 w-12 text-primary">
                <Link href="/">
                  <Bot className="size-8" />
                </Link>
              </Button>
              <h1 className="font-headline text-2xl font-bold text-primary group-data-[state=collapsed]:opacity-0 transition-opacity duration-200">
                RemixVerse
              </h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label, side: 'right', align: 'center' }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
               <h1 className="font-headline text-xl font-semibold">
                {navItems.find((item) => item.href === pathname)?.label || 'ড্যাশবোর্ড'}
              </h1>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
