'use client';
import { useState, useMemo } from 'react';
import { gpaCourses } from '@/lib/mock-data';
import type { CourseForGPA } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

const gradeScale = [
    { label: 'F', value: 0.0, color: 'hsl(0, 70%, 60%)' },
    { label: 'D', value: 1.0, color: 'hsl(30, 70%, 60%)' },
    { label: 'C', value: 2.0, color: 'hsl(60, 70%, 60%)' },
    { label: 'B', value: 3.0, color: 'hsl(90, 70%, 60%)' },
    { label: 'A', value: 4.0, color: 'hsl(120, 70%, 60%)' },
];

const getGradeInfo = (gradeValue: number) => {
    if (gradeValue >= 3.85) return { label: 'A', color: 'hsl(120, 70%, 60%)' };
    if (gradeValue >= 3.5) return { label: 'A-', color: 'hsl(110, 70%, 60%)' };
    if (gradeValue >= 3.15) return { label: 'B+', color: 'hsl(100, 70%, 60%)' };
    if (gradeValue >= 2.85) return { label: 'B', color: 'hsl(90, 70%, 60%)' };
    if (gradeValue >= 2.5) return { label: 'B-', color: 'hsl(80, 70%, 60%)' };
    if (gradeValue >= 2.15) return { label: 'C+', color: 'hsl(70, 70%, 60%)' };
    if (gradeValue >= 1.85) return { label: 'C', color: 'hsl(60, 70%, 60%)' };
    if (gradeValue >= 1.5) return { label: 'C-', color: 'hsl(50, 70%, 60%)' };
    if (gradeValue >= 1.0) return { label: 'D', color: 'hsl(30, 70%, 60%)' };
    return { label: 'F', color: 'hsl(0, 70%, 60%)' };
};


export default function GpaSimulator() {
  const [courses, setCourses] = useState<CourseForGPA[]>(gpaCourses);
  const [activeSliderColor, setActiveSliderColor] = useState('hsl(222.2, 47.4%, 13.2%)');

  const handleGradeChange = (courseId: string, newGrade: number) => {
    setCourses(prevCourses =>
      prevCourses.map(course =>
        course.id === courseId ? { ...course, grade: newGrade } : course
      )
    );
  };
  
  const handleSliderInteraction = (gradeValue: number) => {
    const { color } = getGradeInfo(gradeValue);
    setActiveSliderColor(color);
  };

  const { totalGpa, totalCredits } = useMemo(() => {
    const totalPoints = courses.reduce((acc, course) => acc + course.grade * course.credits, 0);
    const totalCredits = courses.reduce((acc, course) => acc + course.credits, 0);
    const totalGpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
    return { totalGpa, totalCredits };
  }, [courses]);

  const gpaColor = getGradeInfo(parseFloat(totalGpa as string)).color;

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map(course => {
                const gradeInfo = getGradeInfo(course.grade);
                return (
                    <Card key={course.id} className="overflow-hidden">
                        <CardHeader>
                            <CardTitle>{course.name}</CardTitle>
                            <CardDescription>{course.credits} Credits</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-muted-foreground">Grade</span>
                                <span className="font-bold text-2xl" style={{color: gradeInfo.color}}>{gradeInfo.label}</span>
                            </div>
                            <Slider
                                min={0}
                                max={4}
                                step={0.01}
                                value={[course.grade]}
                                onValueChange={(value) => {
                                    handleGradeChange(course.id, value[0])
                                    handleSliderInteraction(value[0]);
                                }}
                                onValueCommit={() => setActiveSliderColor('hsl(222.2, 47.4%, 13.2%)')}
                            />
                        </CardContent>
                    </Card>
                )
            })}
        </div>
        <div className="lg:sticky top-24 w-full lg:w-72 flex-shrink-0">
            <Card className="text-center transition-colors duration-500" style={{backgroundColor: activeSliderColor}}>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Simulated GPA</CardTitle>
                </CardHeader>
                <CardContent>
                     <div
                        className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-4 transition-colors duration-500"
                        style={{ borderColor: gpaColor }}
                    >
                        <span className="text-5xl font-bold tracking-tighter" >
                            {totalGpa}
                        </span>
                    </div>
                    <p className="mt-4 text-sm text-muted-foreground">{totalCredits} Total Credits</p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
