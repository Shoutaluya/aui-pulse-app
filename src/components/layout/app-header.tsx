'use client';

import { Bell, GraduationCap, CheckCircle, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { notifications } from '@/lib/mock-data';
import { Separator } from '../ui/separator';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '../ui/badge';
import { useEnergy } from '@/hooks/use-energy';

export default function AppHeader() {
  const isMobile = useIsMobile();
  const unreadCount = notifications.filter(n => !n.read).length;
  const { energy } = useEnergy();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <SidebarTrigger className={cn('block', !isMobile && 'hidden')} />
        <GraduationCap className="h-8 w-8 text-primary" />
        <h1 className="font-headline text-xl font-semibold tracking-tight">AUI Pulse</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-bold text-lg">{energy}/10</span>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Notifications</h4>
                <p className="text-sm text-muted-foreground">You have {unreadCount} unread messages.</p>
              </div>
              <Separator />
              <div className="grid gap-2">
                {notifications.map(notification => (
                  <div
                    key={notification.id}
                    className="grid grid-cols-[25px_1fr] items-start gap-3 rounded-md p-2 hover:bg-accent"
                  >
                    <notification.icon className={cn("h-5 w-5 mt-0.5", !notification.read ? "text-primary" : "text-muted-foreground")} />
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{notification.title}</p>
                      <p className="text-sm text-muted-foreground">{notification.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
