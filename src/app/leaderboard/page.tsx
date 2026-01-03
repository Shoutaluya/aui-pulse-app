import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { leaderboard } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Leaderboard</h1>
                <p className="text-muted-foreground">See who's at the top of the academic ladder.</p>
            </div>
            <Card>
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {leaderboard.map((user) => (
                                <TableRow key={user.rank} className={cn(user.isCurrentUser && 'bg-primary/10')}>
                                    <TableCell>
                                        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-muted font-bold text-lg">
                                            {user.rank <= 3 ? (
                                                <Trophy className={cn("h-6 w-6", 
                                                    user.rank === 1 && "text-primary",
                                                    user.rank === 2 && "text-yellow-200/80",
                                                    user.rank === 3 && "text-amber-600",
                                                )} />
                                            ) : user.rank}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                                <AvatarImage src={PlaceHolderImages.find(img => img.id === user.avatarId)?.imageUrl} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{user.name}{user.isCurrentUser && " (You)"}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-mono text-lg">{user.points.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
