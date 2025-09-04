
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PRInput } from './components/PRInput';
import { ReviewOutput } from './components/ReviewOutput';
import { Footer } from './components/Footer';
import { generateCodeReview } from './services/geminiService';
import { ReviewStatus } from './types';

interface AppState {
  status: ReviewStatus;
  review: string | null;
  error: string | null;
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    status: ReviewStatus.Idle,
    review: null,
    error: null,
  });

  const handleReviewRequest = useCallback(async (diff: string) => {
    setState({ status: ReviewStatus.Loading, review: null, error: null });
    try {
      const reviewText = await generateCodeReview(diff);
      setState({ status: ReviewStatus.Success, review: reviewText, error: null });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setState({ status: ReviewStatus.Error, review: null, error: errorMessage });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col font-sans">
      <Header />
      <main className="flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        <div className="flex-grow flex flex-col gap-8">
          <PRInput onReview={handleReviewRequest} isLoading={state.status === ReviewStatus.Loading} />
          <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 flex-grow">
            <ReviewOutput status={state.status} review={state.review} error={state.error} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
