import type { Notification, Timetable, LeaderboardUser, Topic, CourseForGPA } from './types';
import { FileText, Bell, Trophy, GraduationCap, CheckCircle } from 'lucide-react';

export const notifications: Notification[] = [
  {
    id: '1',
    icon: FileText,
    title: 'New Assignment: Quantum Physics',
    description: 'Chapter 3 problems are due next Monday.',
    read: false,
  },
  {
    id: '2',
    icon: Bell,
    title: 'Class Reminder: AI Ethics',
    description: 'Your class starts in 15 minutes in room 101.',
    read: false,
  },
  {
    id: '3',
    icon: CheckCircle,
    title: 'Grade Update: History of Magic',
    description: 'Your midterm grade has been posted: A-',
    read: true,
  },
];

export const timetable: Timetable = {
  Monday: [
    {
      id: '1',
      name: 'Quantum Physics',
      code: 'PHY301',
      instructor: 'Dr. Evelyn Reed',
      startTime: '10:00',
      endTime: '11:30',
      day: 'Monday',
      color: 'bg-blue-500/20 border-blue-500',
    },
    {
      id: '2',
      name: 'Advanced Algorithms',
      code: 'CS402',
      instructor: 'Prof. Alan Turing',
      startTime: '14:00',
      endTime: '15:30',
      day: 'Monday',
      color: 'bg-purple-500/20 border-purple-500',
    },
  ],
  Tuesday: [
    {
      id: '3',
      name: 'AI Ethics',
      code: 'PHI250',
      instructor: 'Dr. Sofia Al-Jamil',
      startTime: '11:00',
      endTime: '12:30',
      day: 'Tuesday',
      color: 'bg-green-500/20 border-green-500',
    },
  ],
  Wednesday: [
    {
      id: '1',
      name: 'Quantum Physics',
      code: 'PHY301',
      instructor: 'Dr. Evelyn Reed',
      startTime: '10:00',
      endTime: '11:30',
      day: 'Wednesday',
      color: 'bg-blue-500/20 border-blue-500',
    },
    {
      id: '4',
      name: 'History of Magic',
      code: 'HIS101',
      instructor: 'Prof. Albus Dumbledore',
      startTime: '13:00',
      endTime: '14:30',
      day: 'Wednesday',
      color: 'bg-red-500/20 border-red-500',
    },
  ],
  Thursday: [
     {
      id: '3',
      name: 'AI Ethics',
      code: 'PHI250',
      instructor: 'Dr. Sofia Al-Jamil',
      startTime: '11:00',
      endTime: '12:30',
      day: 'Thursday',
      color: 'bg-green-500/20 border-green-500',
    },
  ],
  Friday: [
    {
      id: '2',
      name: 'Advanced Algorithms',
      code: 'CS402',
      instructor: 'Prof. Alan Turing',
      startTime: '14:00',
      endTime: '15:30',
      day: 'Friday',
      color: 'bg-purple-500/20 border-purple-500',
    },
  ],
};

export const leaderboard: LeaderboardUser[] = [
    { rank: 1, name: 'Nova', avatarId: 'user-avatar-2', points: 42000, isCurrentUser: false },
    { rank: 2, name: 'Orion', avatarId: 'user-avatar-3', points: 39500, isCurrentUser: false },
    { rank: 3, name: 'Lyra', avatarId: 'user-avatar-4', points: 38100, isCurrentUser: false },
    { rank: 4, name: 'aghogho aluya', avatarId: 'user-avatar-1', points: 35250, isCurrentUser: true },
    { rank: 5, name: 'Cygnus', avatarId: 'user-avatar-5', points: 33400, isCurrentUser: false },
    { rank: 6, name: 'Vela', avatarId: 'user-avatar-6', points: 31000, isCurrentUser: false },
];

export const topics: Topic[] = [
  {
    id: 't1',
    title: 'Classical Mechanics',
    description: 'The study of the motion of bodies under the action of forces.',
    content: '...',
    isUnlocked: true,
    isCompleted: true,
    position: { x: 5, y: 50 },
    prerequisites: [],
  },
  {
    id: 't2',
    title: 'Electromagnetism',
    description: 'The interaction between electric currents or fields and magnetic fields.',
    content: '...',
    isUnlocked: true,
    isCompleted: true,
    position: { x: 30, y: 30 },
    prerequisites: ['t1'],
  },
  {
    id: 't3',
    title: 'Special Relativity',
    description: 'Theory of the relationship between space and time.',
    content: '...',
    isUnlocked: true,
    isCompleted: false,
    position: { x: 30, y: 70 },
    prerequisites: ['t1'],
  },
  {
    id: 't4',
    title: 'Quantum Mechanics',
    description: 'The fundamental theory of nature at the smallest scales.',
    content: '...',
    isUnlocked: true,
    isCompleted: false,
    position: { x: 65, y: 50 },
    prerequisites: ['t2', 't3'],
  },
   {
    id: 't5',
    title: 'Quantum Field Theory',
    description: 'Combines classical field theory, special relativity, and quantum mechanics.',
    content: '...',
    isUnlocked: false,
    isCompleted: false,
    position: { x: 95, y: 50 },
    prerequisites: ['t4'],
  },
];

export const gpaCourses: CourseForGPA[] = [
  { id: 'gpa1', name: 'Quantum Physics', credits: 4, grade: 4.0 },
  { id: 'gpa2', name: 'Advanced Algorithms', credits: 3, grade: 3.7 },
  { id: 'gpa3', name: 'AI Ethics', credits: 3, grade: 3.3 },
  { id: 'gpa4', name: 'History of Magic', credits: 2, grade: 4.0 },
];
