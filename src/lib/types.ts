import type { LucideIcon } from "lucide-react";

export type Notification = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  read: boolean;
};

export type TimetableCourse = {
  id: string;
  name: string;
  code: string;
  instructor: string;
  startTime: string;
  endTime: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  color: string;
};

export type Timetable = {
  [key: string]: TimetableCourse[];
};

export type LeaderboardUser = {
  rank: number;
  name: string;
  avatarId: string;
  points: number;
  isCurrentUser: boolean;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
  content: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  position: { x: number; y: number };
  prerequisites: string[];
};

export type CourseForGPA = {
    id: string;
    name: string;
    credits: number;
    grade: number; // 0-4 scale, e.g., 4.0 for A, 3.7 for A-, etc.
};
