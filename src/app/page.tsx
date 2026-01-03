import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import NowDeck from '@/components/dashboard/now-deck';
import {
  GraduationCap,
  Target,
  FlaskConical,
  BookOpen,
  Trophy,
  Calculator,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { leaderboard } from '@/lib/mock-data';

export default function Home() {
  const currentUser = leaderboard.find(u => u.isCurrentUser);
  const nextMilestone = 'Master of Quantum Physics';
  const pointsToNext = 1200;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="col-span-1 md:col-span-2 lg:col-span-2 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-primary">Now Deck</CardTitle>
          <CardDescription>Your immediate focus.</CardDescription>
        </CardHeader>
        <CardContent>
          <NowDeck />
        </CardContent>
      </Card>

      <Card className="col-span-1 md:col-span-1 lg:col-span-2 bg-card/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Welcome back, Aghogho!</CardTitle>
            <CardDescription>
              Rank #{currentUser?.rank} | {currentUser?.points.toLocaleString()} Points
            </CardDescription>
          </div>
          <Avatar className="h-12 w-12">
             <AvatarImage src={PlaceHolderImages.find(img => img.id === 'user-avatar-1')?.imageUrl} alt="User Avatar" />
             <AvatarFallback>AA</AvatarFallback>
          </Avatar>
        </CardHeader>
        <CardContent>
            <div className="text-sm text-muted-foreground">Next Milestone: <span className="font-bold text-primary">{nextMilestone}</span></div>
            <div className="mt-2 w-full bg-muted rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{width: "45%"}}></div>
            </div>
            <div className="text-xs text-right mt-1">{pointsToNext.toLocaleString()} points to go</div>
        </CardContent>
      </Card>

      <Link href="/exam" className="col-span-1">
        <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg">
          <CardHeader>
            <Target className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline pt-4">Duel with The Oracle</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Generate adaptive exams to test your knowledge.</CardDescription>
          </CardContent>
        </Card>
      </Link>

      <Link href="/gpa-simulator" className="col-span-1">
        <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg">
          <CardHeader>
            <Calculator className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline pt-4">The Fortune Teller</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Simulate your GPA and predict your future.</CardDescription>
          </CardContent>
        </Card>
      </Link>
      
      <Link href="/neural-tree" className="col-span-1">
        <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg">
          <CardHeader>
            <FlaskConical className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline pt-4">Neural Tree</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Visualize your learning path and unlock topics.</CardDescription>
          </CardContent>
        </Card>
      </Link>

      <Link href="/leaderboard" className="col-span-1">
        <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg">
          <CardHeader>
            <Trophy className="h-8 w-8 text-primary" />
            <CardTitle className="font-headline pt-4">Leaderboard</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>See how you stack up against your peers.</CardDescription>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
