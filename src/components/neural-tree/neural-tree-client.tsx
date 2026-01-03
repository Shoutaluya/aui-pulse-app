'use client';
import { useState, useMemo, useEffect } from 'react';
import type { Topic } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"


type TopicNodeProps = {
  topic: Topic;
  onComplete: (topicId: string) => void;
};

const TopicNode = ({ topic, onComplete }: TopicNodeProps) => {
    const [isGlowing, setIsGlowing] = useState(false);
    const [isFlashing, setIsFlashing] = useState(false);

    const handleComplete = () => {
        if (!topic.isCompleted && topic.isUnlocked) {
            setIsFlashing(true);
            setTimeout(() => {
                onComplete(topic.id);
                setIsFlashing(false);
                setIsGlowing(true);
                if(navigator.vibrate) navigator.vibrate(100);
                setTimeout(() => setIsGlowing(false), 500); // Glow for 0.5s
            }, 200); // Flash for 0.2s
        }
    };
    
    const nodeStateClasses = {
        locked: 'bg-gray-700/30',
        unlocked: 'bg-white animate-pulse-slow',
        mastered: 'bg-primary shadow-[0_0_15px] shadow-primary',
    }

    const currentState = topic.isCompleted ? 'mastered' : topic.isUnlocked ? 'unlocked' : 'locked';

    return (
        <Popover>
            <PopoverTrigger asChild>
                 <div
                    className={cn(
                        "absolute w-4 h-4 rounded-full transition-all duration-500 cursor-pointer",
                        nodeStateClasses[currentState],
                        isFlashing && 'bg-white shadow-[0_0_25px_5px] shadow-white',
                        isGlowing && 'shadow-lg shadow-primary/50 ring-2 ring-primary'
                    )}
                    style={{ left: `${topic.position.x}%`, top: `${topic.position.y}%`, transform: 'translate(-50%, -50%)' }}
                />
            </PopoverTrigger>
            {topic.isUnlocked && (
                 <PopoverContent className="w-56" align="start">
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-bold">{topic.title}</h4>
                            <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </div>
                        <div className="flex justify-between gap-2">
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/reader/${topic.id}`}><BookOpen className="mr-2 h-4 w-4"/>Read</Link>
                            </Button>
                            <Button 
                                variant={topic.isCompleted ? 'secondary' : 'default'} 
                                size="sm" 
                                onClick={handleComplete} 
                                disabled={topic.isCompleted}
                            >
                                {topic.isCompleted ? 'Mastered' : 'Complete'}
                            </Button>
                        </div>
                    </div>
                </PopoverContent>
            )}
        </Popover>
    );
};

export default function NeuralTreeClient({ initialTopics }: { initialTopics: Topic[] }) {
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  const [animatedConnections, setAnimatedConnections] = useState<Set<string>>(new Set());

  const handleCompleteTopic = (topicId: string) => {
    let nextUnlockedTopics: string[] = [];
    
    setTopics(prevTopics => {
      const newTopics = prevTopics.map(t => 
        t.id === topicId ? { ...t, isCompleted: true } : t
      );
      
      const updatedTopics = newTopics.map(t => {
        if (t.prerequisites.includes(topicId)) {
            const prereqsMet = t.prerequisites.every(prereqId => 
              newTopics.find(p => p.id === prereqId)?.isCompleted
            );
            if (!t.isUnlocked && prereqsMet) {
                nextUnlockedTopics.push(t.id);
                return { ...t, isUnlocked: true };
            }
        }
        return t;
      });

      return updatedTopics;
    });

    nextUnlockedTopics.forEach(unlockedTopicId => {
        const connId = `${topicId}-${unlockedTopicId}`;
        setAnimatedConnections(prev => new Set(prev).add(connId));
    });
  };

  const connections = useMemo(() => {
    return topics.flatMap(topic => 
      topic.prerequisites.map(prereqId => {
        const prereq = topics.find(t => t.id === prereqId);
        if (!prereq) return null;
        return { id: `${prereq.id}-${topic.id}`, from: prereq, to: topic };
      })
    ).filter(Boolean);
  }, [topics]);

  return (
    <>
      <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 0 }}>
        <defs>
            <marker id="arrow-gold" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
            </marker>
             <marker id="arrow-grey" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--border))" />
            </marker>
        </defs>
        {connections.map((conn, index) => {
          if (!conn) return null;
          const { from, to, id } = conn;
          const isMastered = to.isUnlocked;
          const isAnimating = animatedConnections.has(id);

          return (
            <g key={id}>
              <line
                x1={`${from.position.x}%`}
                y1={`${from.position.y}%`}
                x2={`${to.position.x}%`}
                y2={`${to.position.y}%`}
                stroke={isMastered ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                strokeWidth="1"
                className="transition-all duration-500"
              />
               {isAnimating && (
                 <line
                    x1={`${from.position.x}%`}
                    y1={`${from.position.y}%`}
                    x2={`${to.position.x}%`}
                    y2={`${to.position.y}%`}
                    stroke="hsl(var(--primary))"
                    strokeWidth="1.5"
                    className="animate-energy-beam"
                >
                    <style>{`
                        @keyframes energy-beam {
                            from { stroke-dashoffset: 200; }
                            to { stroke-dashoffset: 0; }
                        }
                        .animate-energy-beam {
                            stroke-dasharray: 200;
                            animation: energy-beam 1s linear forwards;
                        }
                    `}</style>
                 </line>
               )}
            </g>
          );
        })}
      </svg>
      <div className="relative w-full h-full">
        {topics.map(topic => (
            <TopicNode key={topic.id} topic={topic} onComplete={handleCompleteTopic} />
        ))}
      </div>
    </>
  );
}
