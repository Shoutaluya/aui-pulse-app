'use client';

import { timetable } from '@/lib/mock-data';
import type { TimetableCourse } from '@/lib/types';
import { useEffect, useState } from 'react';
import { formatDistanceToNow, set } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Calendar, Clock, User } from 'lucide-react';

const getNextClass = (): TimetableCourse | null => {
  const now = new Date();
  const dayOfWeek = now.getDay(); // Sunday - 0, Monday - 1, etc.
  const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  
  const todayCourses = timetable[weekDays[dayOfWeek] as keyof typeof timetable] || [];

  const upcomingToday = todayCourses.find(course => {
    const [hours, minutes] = course.startTime.split(':');
    const courseTime = set(now, { hours: parseInt(hours), minutes: parseInt(minutes), seconds: 0 });
    return courseTime > now;
  });

  if (upcomingToday) return upcomingToday;

  // Check for next days
  for (let i = 1; i <= 7; i++) {
    const nextDayIndex = (dayOfWeek + i) % 7;
    const nextDayCourses = timetable[weekDays[nextDayIndex] as keyof typeof timetable];
    if (nextDayCourses && nextDayCourses.length > 0) {
      return nextDayCourses[0];
    }
  }

  return null;
};

const calculateTimeToNextClass = (nextClass: TimetableCourse | null) => {
    if (!nextClass) return null;

    const now = new Date();
    const dayMap = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5 };
    
    let nextClassDate = new Date();
    const [hours, minutes] = nextClass.startTime.split(':');
    nextClassDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    let currentDay = now.getDay();
    if (currentDay === 0) currentDay = 7; // Sunday
    if (currentDay === 6) currentDay = 6; // Saturday
    currentDay = currentDay -1;

    let dayDiff = dayMap[nextClass.day] - (currentDay+1);

    if (dayDiff < 0 || (dayDiff === 0 && nextClassDate < now)) {
        dayDiff += 7;
    }
    
    nextClassDate.setDate(now.getDate() + dayDiff);
    
    return nextClassDate;
};


export default function NowDeck() {
  const [nextClass, setNextClass] = useState<TimetableCourse | null>(null);
  const [timeToNext, setTimeToNext] = useState<Date | null>(null);
  const [countdown, setCountdown] = useState<string>('');

  useEffect(() => {
    const nc = getNextClass();
    setNextClass(nc);
    const ttnc = calculateTimeToNextClass(nc);
    setTimeToNext(ttnc);
  }, []);

  useEffect(() => {
    if (!timeToNext) return;

    const interval = setInterval(() => {
      setCountdown(formatDistanceToNow(timeToNext, { addSuffix: true }));
    }, 1000);

    return () => clearInterval(interval);
  }, [timeToNext]);

  if (!nextClass || !timeToNext) {
    return <p>No upcoming classes. Enjoy your break!</p>;
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="flex-1">
            <h3 className="font-headline text-2xl tracking-tight text-primary">{nextClass.name}</h3>
            <p className="text-muted-foreground">{nextClass.code}</p>
            <div className="mt-4 flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground"/> {nextClass.instructor}</div>
                <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground"/> {nextClass.day}, {nextClass.startTime} - {nextClass.endTime}</div>
            </div>
        </div>
        <div className="flex-shrink-0 text-center lg:text-right">
            <p className="text-lg text-muted-foreground">Starts</p>
            <p className="font-headline text-4xl lg:text-6xl font-bold tracking-tighter text-foreground">{countdown}</p>
        </div>
    </div>
  );
}
