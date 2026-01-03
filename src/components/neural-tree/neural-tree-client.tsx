'use client';
import { useState, useMemo } from 'react';
import type { Topic } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { BookOpen, Sparkles, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"


type TopicNodeProps = {
  topic: Topic;
};

const TopicNode = ({ topic }: TopicNodeProps) => {
    const isLocked = !topic.isUnlocked;
    const isUnlocked = topic.isUnlocked && !topic.isCompleted;
    const isMastered = topic.isCompleted;

    return (
        <Popover>
            <PopoverTrigger asChild>
                 <div
                    className={cn(
                        "absolute cursor-pointer transition-all duration-300 flex items-center justify-center p-2 rounded-full",
                        isLocked && "cursor-not-allowed",
                    )}
                    style={{ left: `${topic.position.x}%`, top: `${topic.position.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                    <div className={cn(
                        "h-12 w-12 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all duration-300 transform hover:scale-110",
                         isLocked && "bg-slate-700",
                         isUnlocked && "bg-primary/50 animate-pulse-slow",
                         isMastered && "bg-primary",
                    )}>
                        {isLocked ? <Lock size={20}/> : topic.title.substring(0, 2)}
                    </div>
                </div>
            </PopoverTrigger>
            {topic.isUnlocked && (
                 <PopoverContent className="w-56" align="start">
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-bold">{topic.title}</h4>
                            <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </div>
                         <Button variant="outline" size="sm" asChild className="w-full">
                            <Link href={`/reader/${topic.id}`}><BookOpen className="mr-2 h-4 w-4"/>Read to Master</Link>
                        </Button>
                    </div>
                </PopoverContent>
            )}
        </Popover>
    );
};

export default function NeuralTreeClient({ initialTopics }: { initialTopics: Topic[] }) {
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  
  const connections = useMemo(() => {
    return topics.flatMap(topic => 
      topic.prerequisites.map(prereqId => {
        const prereq = topics.find(t => t.id === prereqId);
        if (!prereq) return null;
        return { id: `${prereq.id}-${topic.id}`, from: prereq, to: topic };
      })
    ).filter((c): c is { id: string; from: Topic; to: Topic } => c !== null);
  }, [topics]);

  return (
    <>
      <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 1 }}>
        {connections.map((conn) => {
          const { from, to, id } = conn;
          const isUnlocked = from.isCompleted;

          return (
            <g key={id}>
              <line
                x1={`${from.position.x}%`}
                y1={`${from.position.y}%`}
                x2={`${to.position.x}%`}
                y2={`${to.position.y}%`}
                stroke={isUnlocked ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                strokeWidth="1"
                strokeOpacity={isUnlocked ? 0.7 : 0.2}
                className="transition-all duration-1000"
              />
            </g>
          );
        })}
      </svg>
      <div className="relative w-full h-full z-10">
        {topics.map(topic => (
            <TopicNode key={topic.id} topic={topic} />
        ))}
      </div>
    </>
  );
}
