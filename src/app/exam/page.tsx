'use client';
import { useState } from 'react';
import type { z } from 'zod';
import type { AdaptiveExamGenerationOutput } from '@/ai/flows/adaptive-exam-generation';
import { generateAdaptiveExam } from '@/ai/flows/adaptive-exam-generation';
import ExamConfigForm from '@/components/exam/exam-config-form';
import GeneratingAnimation from '@/components/exam/generating-animation';
import ActiveExam from '@/components/exam/active-exam';
import ExamResults from '@/components/exam/exam-results';

type ExamPageStatus = 'form' | 'generating' | 'active' | 'results';

export type UserAnswer = {
  question: string;
  answer: string;
};

export default function ExamPage() {
  const [status, setStatus] = useState<ExamPageStatus>('form');
  const [examQuestions, setExamQuestions] = useState<string[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateExam = async (data: {
    topics: string[];
    difficultyLevel: 'easy' | 'medium' | 'hard';
    numberOfQuestions: number;
  }) => {
    setStatus('generating');
    setError(null);
    try {
      const result: AdaptiveExamGenerationOutput = await generateAdaptiveExam(data);
      if (result && result.examQuestions && result.examQuestions.length > 0) {
        setExamQuestions(result.examQuestions);
        setStatus('active');
      } else {
        setError('Failed to generate exam questions. The Oracle is silent. Please try again.');
        setStatus('form');
      }
    } catch (e) {
      console.error(e);
      setError('An unexpected error occurred while consulting The Oracle. Please check the console.');
      setStatus('form');
    }
  };

  const handleFinishExam = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setStatus('results');
  };

  const handleRetake = () => {
    setExamQuestions([]);
    setUserAnswers([]);
    setStatus('form');
  };

  return (
    <div className="container mx-auto py-8">
      {status === 'form' && (
        <ExamConfigForm onGenerate={handleGenerateExam} error={error} />
      )}
      {status === 'generating' && <GeneratingAnimation />}
      {status === 'active' && (
        <ActiveExam questions={examQuestions} onFinish={handleFinishExam} />
      )}
      {status === 'results' && (
        <ExamResults
          questions={examQuestions}
          answers={userAnswers}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}
