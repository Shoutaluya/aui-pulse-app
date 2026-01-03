'use client';
import { useState, useMemo } from 'react';
import type { Topic } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { BookOpen, Sparkles } from 'lucide-react';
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
    
    const isLocked = !topic.isUnlocked;
    const isUnlocked = topic.isUnlocked && !topic.isCompleted;
    const isMastered = topic.isCompleted;

    return (
        <Popover>
            <PopoverTrigger asChild>
                 <div
                    className={cn(
                        "absolute cursor-pointer transition-all duration-500 flex items-center justify-center",
                        isLocked && "pointer-events-none",
                        isFlashing && 'z-20'
                    )}
                    style={{ left: `${topic.position.x}%`, top: `${topic.position.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                    {isUnlocked && <div className="h-6 w-6 absolute rounded-full bg-white animate-glow"></div>}
                    {isMastered && <div className="h-6 w-6 absolute rounded-full bg-primary animate-glow"></div>}
                    <div className={cn(
                        "h-2.5 w-2.5 rounded-full transition-colors duration-500 relative",
                        isLocked && "bg-slate-700",
                        isUnlocked && "bg-white",
                        isMastered && "bg-primary",
                        isFlashing && "bg-white scale-150 shadow-[0_0_25px_5px] shadow-white"
                    )}>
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
                        <div className="flex justify-between gap-2">
                             <Button variant="outline" size="sm" asChild>
                                <Link href={`/reader/${topic.id}`}><BookOpen className="mr-2 h-4 w-4"/>Read</Link>
                            </Button>
                            <Button 
                                variant={isMastered ? 'secondary' : 'default'} 
                                size="sm" 
                                onClick={handleComplete} 
                                disabled={isMastered}
                                className="disabled:cursor-not-allowed"
                            >
                                {isMastered ? 'Mastered' : 'Complete'}
                                {isMastered && <Sparkles className="ml-2 h-4 w-4 text-primary" />}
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
        t.id === topicId ? { ...t, isCompleted: true, isUnlocked: true } : t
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
        const prereqs = topics.find(t => t.id === unlockedTopicId)?.prerequisites || [];
        prereqs.forEach(prereqId => {
            const connId = `${prereqId}-${unlockedTopicId}`;
             if(prereqId === topicId){
                setAnimatedConnections(prev => new Set(prev).add(connId));
            }
        });
    });
  };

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
          const isAnimating = animatedConnections.has(id);

          return (
            <g key={id}>
              <line
                x1={`${from.position.x}%`}
                y1={`${from.position.y}%`}
                x2={`${to.position.x}%`}
                y2={`${to.position.y}%`}
                stroke={isUnlocked ? 'hsl(var(--primary))' : 'hsl(var(--border))'}
                strokeWidth="0.5"
                strokeOpacity={isUnlocked ? 0.5 : 0.2}
                className="transition-all duration-1000"
              />
               {isAnimating && (
                 <line
                    x1={`${from.position.x}%`}
                    y1={`${from.position.y}%`}
                    x2={`${to.position.x}%`}
                    y2={`${to.position.y}%`}
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    className="animate-energy-beam"
                >
                    <style>{`
                        @keyframes energy-beam {
                            from { stroke-dashoffset: 200; opacity: 1; }
                            to { stroke-dashoffset: 0; opacity: 1; }
                        }
                        .animate-energy-beam {
                            stroke-dasharray: 200;
                            animation: energy-beam 0.7s ease-out forwards;
                        }
                    `}</style>
                 </line>
               )}
            </g>
          );
        })}
      </svg>
      <div className="relative w-full h-full z-10">
        {topics.map(topic => (
            <TopicNode key={topic.id} topic={topic} onComplete={handleCompleteTopic} />
        ))}
      </div>
    </>
  );
}
