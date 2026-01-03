import type { UserAnswer } from '@/app/exam/page';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { CheckCircle, Repeat, XCircle } from 'lucide-react';

type ExamResultsProps = {
  questions: string[];
  answers: UserAnswer[];
  onRetake: () => void;
};

// This is a mock feedback function. In a real scenario, this would involve another AI call.
const getMockFeedback = (answer: string) => {
    if (answer.length < 10) return "Your answer was a bit brief. Try to elaborate more next time.";
    if (answer.length > 50) return "A well-detailed response. Good job providing context.";
    return "This is a solid answer. It covers the main points required.";
}

export default function ExamResults({ questions, answers, onRetake }: ExamResultsProps) {
  // Mock scoring
  const score = answers.reduce((acc, ans) => acc + (ans.answer.length > 10 ? 1 : 0), 0);
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <Card className="max-w-3xl mx-auto">
        <CardHeader className="text-center">
            <CardTitle className="font-headline text-4xl text-primary">Results</CardTitle>
            <CardDescription>The Oracle has judged your performance.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-center my-8">
                <p className="text-muted-foreground">You scored</p>
                <p className="text-7xl font-bold font-headline">{percentage}%</p>
                <p className="text-xl text-muted-foreground">({score} out of {questions.length} correct)</p>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                    <AccordionTrigger>Review Your Answers</AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-6">
                        {answers.map((ans, index) => (
                            <div key={index}>
                                <h4 className="font-semibold">{index + 1}. {ans.question}</h4>
                                <p className="mt-2 text-sm text-muted-foreground p-3 bg-muted rounded-md">{ans.answer || "No answer provided."}</p>
                                <div className={`mt-2 flex items-center gap-2 text-sm p-3 rounded-md ${ans.answer.length > 10 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                    {ans.answer.length > 10 ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                    <p><span className="font-bold">Feedback:</span> {getMockFeedback(ans.answer)}</p>
                                </div>
                            </div>
                        ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardContent>
        <CardFooter>
             <Button onClick={onRetake} size="lg" className="w-full">
                <Repeat className="mr-2 h-4 w-4" /> Try Again
            </Button>
        </CardFooter>
    </Card>
  );
}
