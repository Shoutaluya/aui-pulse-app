'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { topics } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal, Zap } from 'lucide-react';
import { useEnergy } from '@/hooks/use-energy';

const availableTopics = topics
  .filter(t => t.isCompleted)
  .map(t => ({ id: t.id, label: t.title }));

const formSchema = z.object({
  topics: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one topic.',
  }),
  difficultyLevel: z.enum(['easy', 'medium', 'hard']),
  numberOfQuestions: z.number().min(3).max(20),
});

type ExamConfigFormProps = {
  onGenerate: (data: z.infer<typeof formSchema>) => void;
  error: string | null;
};

export default function ExamConfigForm({ onGenerate, error }: ExamConfigFormProps) {
  const { energy, spendEnergy } = useEnergy();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topics: [],
      difficultyLevel: 'medium',
      numberOfQuestions: 5,
    },
  });

  const hasEnoughEnergy = energy >= 1;

  const handleSubmit = (data: z.infer<typeof formSchema>) => {
    if (spendEnergy(1)) {
        onGenerate(data);
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-primary">Duel with The Oracle</CardTitle>
        <CardDescription>Configure your adaptive exam. The Oracle awaits your challenge.</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
            <Alert variant="destructive" className="mb-6">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="topics"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Topics</FormLabel>
                    <FormDescription>
                      Select the topics you want to be tested on.
                    </FormDescription>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                  {availableTopics.map(item => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="topics"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={item.id}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item.label)}
                                onCheckedChange={checked => {
                                  return checked
                                    ? field.onChange([...field.value, item.label])
                                    : field.onChange(
                                        field.value?.filter(
                                          value => value !== item.label
                                        )
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {item.label}
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="difficultyLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Difficulty Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a difficulty" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="numberOfQuestions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Questions: {field.value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={3}
                      max={20}
                      step={1}
                      defaultValue={[field.value]}
                      onValueChange={(value) => field.onChange(value[0])}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full" disabled={!hasEnoughEnergy}>
                {hasEnoughEnergy ? (
                    'Challenge The Oracle (1 Energy)'
                ) : (
                    'Not Enough Energy'
                )}
                 <Zap className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
