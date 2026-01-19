// src/components/EmotionAnalysis.tsx
'use client';

import { useEffect, useRef, useState } from 'react';

export type EmotionAnalysisResult = {
  emotion: 'happy' | 'neutral' | 'stressed' | 'confused';
  stressLevel: number;
  speechClarity: number;
  timestamp: string;
};

interface EmotionAnalysisProps {
  onAnalysis: (result: EmotionAnalysisResult) => void;
}

export default function EmotionAnalysis({ onAnalysis }: EmotionAnalysisProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  const [emotion, setEmotion] = useState<EmotionAnalysisResult['emotion']>('neutral');
  const [stressLevel, setStressLevel] = useState(0);
  const [speechClarity, setSpeechClarity] = useState(0);

  useEffect(() => {
    const loadModels = async () => {
      try {
        // Mock implementation - in real app, you'd load actual models
        setLoading(false);
        
        // Mock analysis every 3-5 seconds
        const interval = setInterval(() => {
          const emotions: EmotionAnalysisResult['emotion'][] = ['happy', 'neutral', 'stressed', 'confused'];
          const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
          const randomStress = Math.floor(Math.random() * 100);
          const randomClarity = 80 + Math.floor(Math.random() * 20);
          
          setEmotion(randomEmotion);
          setStressLevel(randomStress);
          setSpeechClarity(randomClarity);
          
          onAnalysis({
            emotion: randomEmotion,
            stressLevel: randomStress,
            speechClarity: randomClarity,
            timestamp: new Date().toISOString()
          });
        }, 3000 + Math.random() * 2000);

        return () => clearInterval(interval);
      } catch (err) {
        console.error('Error in emotion analysis:', err);
        setLoading(false);
      }
    };

    loadModels();
  }, [onAnalysis]);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="font-semibold text-[#833ab4] mb-3">Emotion Analysis</h3>
      
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
          {loading ? (
            <span className="text-sm text-gray-500">Loading...</span>
          ) : (
            <span className="text-4xl">
              {emotion === 'happy' ? '😊' : 
               emotion === 'stressed' ? '😥' : 
               emotion === 'confused' ? '😕' : '😐'}
            </span>
          )}
        </div>
        
        <div className="flex-1 space-y-2">
          <div>
            <div className="text-sm text-gray-600 mb-1">Stress Level</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full" 
                style={{ width: `${stressLevel}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-600 mb-1">Speech Clarity</div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${speechClarity}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      
      {!loading && (
        <p className="text-sm text-gray-600 mt-3">
          Current state: {emotion}
        </p>
      )}
    </div>
  );
}