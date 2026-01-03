'use client';
import { useState, useMemo } from 'react';
import type { Topic } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, Unlock, CheckCircle, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type TopicNodeProps = {
  topic: Topic;
  onComplete: (topicId: string) => void;
};

const TopicNode = ({ topic, onComplete }: TopicNodeProps) => {
    const [isGlowing, setIsGlowing] = useState(false);

    const handleComplete = () => {
        if (!topic.isCompleted && topic.isUnlocked) {
            onComplete(topic.id);
            setIsGlowing(true);
            if(navigator.vibrate) navigator.vibrate(100);
            setTimeout(() => setIsGlowing(false), 500); // Glow for 0.5s
        }
    };

    return (
        <Card
            className={cn(
                "absolute w-56 transition-all duration-500",
                !topic.isUnlocked && "bg-muted/50 border-dashed",
                topic.isCompleted && "border-primary",
                isGlowing && "shadow-lg shadow-primary/50 ring-2 ring-primary"
            )}
            style={{ left: `${topic.position.x}%`, top: `${topic.position.y}%`, transform: 'translate(-50%, -50%)' }}
        >
            <CardHeader>
                <CardTitle className="flex items-center justify-between text-base">
                    <span>{topic.title}</span>
                    {topic.isUnlocked ? (
                        topic.isCompleted ? <CheckCircle className="h-5 w-5 text-green-500" /> : <Unlock className="h-5 w-5 text-primary" />
                    ) : (
                        <Lock className="h-5 w-5 text-muted-foreground" />
                    )}
                </CardTitle>
                <CardDescription className="text-xs pt-1">{topic.description}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between gap-2">
                <Link href={`/reader/${topic.id}`} passHref legacyBehavior>
                    <Button variant="outline" size="sm" asChild disabled={!topic.isUnlocked}>
                        <a><BookOpen className="mr-2 h-4 w-4"/>Read</a>
                    </Button>
                </Link>
                <Button 
                    variant={topic.isCompleted ? 'secondary' : 'default'} 
                    size="sm" 
                    onClick={handleComplete} 
                    disabled={!topic.isUnlocked || topic.isCompleted}
                >
                    {topic.isCompleted ? 'Completed' : 'Complete'}
                </Button>
            </CardFooter>
        </Card>
    );
};

export default function NeuralTreeClient({ initialTopics }: { initialTopics: Topic[] }) {
  const [topics, setTopics] = useState<Topic[]>(initialTopics);

  const handleCompleteTopic = (topicId: string) => {
    setTopics(prevTopics => {
      const newTopics = prevTopics.map(t => 
        t.id === topicId ? { ...t, isCompleted: true } : t
      );
      
      // Unlock next topics
      return newTopics.map(t => {
        const prereqsMet = t.prerequisites.every(prereqId => 
          newTopics.find(p => p.id === prereqId)?.isCompleted
        );
        return { ...t, isUnlocked: t.isUnlocked || prereqsMet };
      });
    });
  };

  const connections = useMemo(() => {
    return topics.flatMap(topic => 
      topic.prerequisites.map(prereqId => {
        const prereq = topics.find(t => t.id === prereqId);
        if (!prereq) return null;
        return { from: prereq, to: topic };
      })
    ).filter(Boolean);
  }, [topics]);

  return (
    <>
      <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: -1 }}>
        {connections.map((conn, index) => {
          if (!conn) return null;
          const { from, to } = conn;
          const isUnlocked = to.isUnlocked;

          return (
            <g key={index}>
              <defs>
                <marker id={`arrow-${index}`} markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill={isUnlocked ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'} />
                </marker>
              </defs>
              <line
                x1={`${from.position.x}%`}
                y1={`${from.position.y}%`}
                x2={`${to.position.x}%`}
                y2={`${to.position.y}%`}
                stroke={isUnlocked ? 'hsl(var(--accent))' : 'hsl(var(--border))'}
                strokeWidth="2"
                strokeDasharray={isUnlocked ? 'none' : '5 5'}
                className="transition-all duration-500"
                markerEnd={`url(#arrow-${index})`}
              />
               {isUnlocked && from.isCompleted && (
                 <line
                    x1={`${from.position.x}%`}
                    y1={`${from.position.y}%`}
                    x2={`${to.position.x}%`}
                    y2={`${to.position.y}%`}
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    className="animate-energy-flow"
                    markerEnd={`url(#arrow-${index})`}
                >
                    <style>{`
                        @keyframes energy-flow {
                            from { stroke-dashoffset: 200; }
                            to { stroke-dashoffset: 0; }
                        }
                        .animate-energy-flow {
                            stroke-dasharray: 10 10;
                            animation: energy-flow 2s linear infinite;
                        }
                    `}</style>
                 </line>
               )}
            </g>
          );
        })}
      </svg>
      {topics.map(topic => (
        <TopicNode key={topic.id} topic={topic} onComplete={handleCompleteTopic} />
      ))}
    </>
  );
}
