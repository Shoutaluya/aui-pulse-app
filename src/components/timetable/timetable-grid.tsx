'use client';
import { timetable } from '@/lib/mock-data';
import type { TimetableCourse } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Clock, User } from 'lucide-react';

const timeSlots = Array.from({ length: 11 }, (_, i) => `${8 + i}:00`);
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const calculateGridPosition = (course: TimetableCourse) => {
  const [startHour, startMinute] = course.startTime.split(':').map(Number);
  const [endHour, endMinute] = course.endTime.split(':').map(Number);

  const startRow = (startHour - 8) * 2 + (startMinute / 30) + 2;
  const endRow = (endHour - 8) * 2 + (endMinute / 30) + 2;

  const dayIndex = days.indexOf(course.day) + 2;

  return {
    gridColumn: `${dayIndex} / span 1`,
    gridRow: `${startRow} / ${endRow}`,
  };
};

export default function TimetableGrid() {
  const allCourses = Object.values(timetable).flat();

  return (
    <div className="bg-card rounded-lg p-4">
      <div
        className="grid gap-x-2"
        style={{
          gridTemplateColumns: '50px repeat(5, 1fr)',
          gridTemplateRows: `30px repeat(${timeSlots.length * 2}, 30px)`,
        }}
      >
        {/* Time slots */}
        {timeSlots.map((time, i) => (
          <div
            key={time}
            className="text-right text-xs text-muted-foreground pr-2"
            style={{ gridRow: `${i * 2 + 2} / span 2`, gridColumn: '1 / span 1' }}
          >
            {time}
          </div>
        ))}

        {/* Day headers */}
        {days.map((day, i) => (
          <div
            key={day}
            className="text-center font-semibold text-sm mb-2"
            style={{ gridRow: '1 / span 1', gridColumn: `${i + 2} / span 1` }}
          >
            {day}
          </div>
        ))}
        
        {/* Grid lines */}
        {Array.from({ length: timeSlots.length * 5}).map((_, i) => (
             <div key={i} className="border-b border-border/50" style={{ gridRow: `${Math.floor(i/5) * 2 + 2}`, gridColumn: `${(i % 5) + 2}` }}></div>
        ))}


        {/* Course blocks */}
        {allCourses.map(course => (
          <Dialog key={course.id}>
            <DialogTrigger asChild>
              <div
                style={calculateGridPosition(course)}
                className={cn(
                  'rounded-lg border p-2 text-xs cursor-pointer transition-all hover:ring-2 hover:ring-primary',
                  course.color
                )}
              >
                <p className="font-bold truncate">{course.name}</p>
                <p className="truncate">{course.code}</p>
              </div>
            </DialogTrigger>
            <DialogContent className="bg-background/80 backdrop-blur-sm border-primary">
              <DialogHeader>
                <DialogTitle className="text-primary text-2xl font-headline">{course.name}</DialogTitle>
                <DialogDescription className="text-base">{course.code}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 my-4">
                <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground"/>
                    <span className="font-medium">{course.instructor}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground"/>
                    <span className="font-medium">{course.day}, {course.startTime} - {course.endTime}</span>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
