import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FadeIn from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Target,
  Zap,
  Award
} from 'lucide-react';
import { AssessmentQuestion, AssessmentAnswer, SkillAssessment, MLResults, SkillBreakdown } from '@/types';
import { AuthService } from '@/lib/auth';
import { CourseService } from '@/lib/courses';

const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: '1',
    text: 'What is the primary purpose of React hooks?',
    type: 'multiple_choice',
    options: [
      'To replace class components entirely',
      'To allow state and lifecycle methods in functional components',
      'To improve performance of React applications',
      'To handle routing in React applications'
    ],
    difficulty: 'medium',
    category: 'React'
  },
  {
    id: '2',
    text: 'Which of the following is NOT a principle of object-oriented programming?',
    type: 'multiple_choice',
    options: [
      'Encapsulation',
      'Inheritance',
      'Polymorphism',
      'Compilation'
    ],
    difficulty: 'easy',
    category: 'Programming Fundamentals'
  },
  {
    id: '3',
    text: 'What does API stand for?',
    type: 'multiple_choice',
    options: [
      'Application Programming Interface',
      'Advanced Programming Implementation',
      'Automated Program Integration',
      'Application Process Interaction'
    ],
    difficulty: 'easy',
    category: 'Web Development'
  },
  {
    id: '4',
    text: 'In machine learning, what is overfitting?',
    type: 'multiple_choice',
    options: [
      'When a model performs well on training data but poorly on new data',
      'When a model is too simple to capture patterns',
      'When training takes too long',
      'When the dataset is too large'
    ],
    difficulty: 'hard',
    category: 'Machine Learning'
  },
  {
    id: '5',
    text: 'Which CSS property is used to create flexbox layouts?',
    type: 'multiple_choice',
    options: [
      'display: flex',
      'layout: flex',
      'flex: true',
      'flexbox: enable'
    ],
    difficulty: 'easy',
    category: 'CSS'
  },
  {
    id: '6',
    text: 'What is the time complexity of binary search?',
    type: 'multiple_choice',
    options: [
      'O(n)',
      'O(log n)',
      'O(n²)',
      'O(1)'
    ],
    difficulty: 'medium',
    category: 'Algorithms'
  },
  {
    id: '7',
    text: 'Which HTTP status code indicates a successful request?',
    type: 'multiple_choice',
    options: [
      '200',
      '404',
      '500',
      '301'
    ],
    difficulty: 'easy',
    category: 'Web Development'
  },
  {
    id: '8',
    text: 'In database design, what is normalization?',
    type: 'multiple_choice',
    options: [
      'The process of organizing data to reduce redundancy',
      'Converting data to a standard format',
      'Backing up database regularly',
      'Encrypting sensitive data'
    ],
    difficulty: 'medium',
    category: 'Database'
  },
  {
    id: '9',
    text: 'What is the main advantage of using TypeScript over JavaScript?',
    type: 'multiple_choice',
    options: [
      'Better performance',
      'Static type checking',
      'Smaller file sizes',
      'Built-in UI components'
    ],
    difficulty: 'medium',
    category: 'TypeScript'
  },
  {
    id: '10',
    text: 'Which design pattern is commonly used for creating objects?',
    type: 'multiple_choice',
    options: [
      'Observer',
      'Factory',
      'Strategy',
      'Decorator'
    ],
    difficulty: 'hard',
    category: 'Design Patterns'
  }
];

export default function AssessmentPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [isStarted, setIsStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<{ mlResults: MLResults; skillBreakdown: SkillBreakdown } | null>(null);

  useEffect(() => {
    const { user: storedUser } = AuthService.getStoredAuth();
    if (!storedUser) {
      router.push('/auth/login');
      return;
    }
    setUser(storedUser);
  }, [router]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStarted && !isCompleted && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            handleSubmitAssessment();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStarted, isCompleted, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartAssessment = () => {
    setIsStarted(true);
  };

  const handleAnswerChange = (value: string) => {
    setCurrentAnswer(value);
  };

  const handleNextQuestion = () => {
    // Save current answer
    const newAnswer: AssessmentAnswer = {
      questionId: ASSESSMENT_QUESTIONS[currentQuestion].id,
      answer: currentAnswer,
      timeSpent: 0, // We could track this if needed
    };

    const updatedAnswers = [...answers];
    const existingIndex = updatedAnswers.findIndex(a => a.questionId === newAnswer.questionId);
    
    if (existingIndex >= 0) {
      updatedAnswers[existingIndex] = newAnswer;
    } else {
      updatedAnswers.push(newAnswer);
    }
    
    setAnswers(updatedAnswers);

    if (currentQuestion < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      // Load existing answer if available
      const nextQuestionId = ASSESSMENT_QUESTIONS[currentQuestion + 1].id;
      const existingAnswer = updatedAnswers.find(a => a.questionId === nextQuestionId);
      setCurrentAnswer(existingAnswer?.answer || '');
    } else {
      handleSubmitAssessment(updatedAnswers);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      // Load existing answer
      const prevQuestionId = ASSESSMENT_QUESTIONS[currentQuestion - 1].id;
      const existingAnswer = answers.find(a => a.questionId === prevQuestionId);
      setCurrentAnswer(existingAnswer?.answer || '');
    }
  };

  const simulateMLAnalysis = (answers: AssessmentAnswer[]): { mlResults: MLResults; skillBreakdown: SkillBreakdown } => {
    // Simulate ML processing with realistic results
    const correctAnswers = [
      '2', '4', '1', '1', '1', '2', '1', '1', '2', '2' // Correct answer indices
    ];

    let correctCount = 0;
    answers.forEach((answer, index) => {
      if (answer.answer === correctAnswers[index]) {
        correctCount++;
      }
    });

    const overallScore = Math.round((correctCount / ASSESSMENT_QUESTIONS.length) * 100);
    const iqScore = Math.round(85 + (overallScore * 0.3)); // Simulate IQ score

    const mlResults: MLResults = {
      overallScore,
      iqScore,
      confidence: Math.random() * 0.2 + 0.8, // 80-100% confidence
      recommendations: [
        'Focus on strengthening foundational programming concepts',
        'Consider taking advanced courses in your areas of interest',
        'Practice more algorithmic problem solving',
        'Explore modern web development frameworks'
      ]
    };

    const skillBreakdown: SkillBreakdown = {
      skills: [
        { name: 'JavaScript/React', level: Math.min(100, overallScore + Math.random() * 20), confidence: 0.9 },
        { name: 'Programming Fundamentals', level: Math.min(100, overallScore + Math.random() * 15), confidence: 0.85 },
        { name: 'Web Development', level: Math.min(100, overallScore + Math.random() * 25), confidence: 0.88 },
        { name: 'Algorithms & Data Structures', level: Math.min(100, overallScore - Math.random() * 10), confidence: 0.82 },
        { name: 'Database Design', level: Math.min(100, overallScore + Math.random() * 10), confidence: 0.78 }
      ]
    };

    return { mlResults, skillBreakdown };
  };

  const handleSubmitAssessment = async (finalAnswers?: AssessmentAnswer[]) => {
    setIsSubmitting(true);
    
    const answersToSubmit = finalAnswers || answers;
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysisResults = simulateMLAnalysis(answersToSubmit);
    
    // Save assessment to localStorage
    if (user) {
      const assessment: SkillAssessment = {
        id: `assessment_${Date.now()}`,
        userId: user.id,
        assessmentType: 'general_skills',
        questions: ASSESSMENT_QUESTIONS,
        answers: answersToSubmit,
        mlResults: analysisResults.mlResults,
        skillBreakdown: analysisResults.skillBreakdown,
        completionDate: new Date().toISOString(),
      };
      
      CourseService.saveUserAssessment(user.id, assessment);
    }
    
    setResults(analysisResults);
    setIsCompleted(true);
    setIsSubmitting(false);
  };

  if (!user) return null;

  if (isSubmitting) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <FadeIn>
            <Card className="text-center">
              <CardContent className="p-12">
                <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-6"></div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Analyzing Your Responses...
                </h2>
                <p className="text-gray-600">
                  Our AI is processing your answers to provide personalized insights and recommendations.
                </p>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
        <Footer />
      </div>
    );
  }

  if (isCompleted && results) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <FadeIn>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Assessment Complete!
              </h1>
              <p className="text-xl text-gray-600">
                Here are your personalized results and recommendations
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <FadeIn delay={100}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="w-5 h-5" />
                    <span>Overall Score</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-blue-600 mb-2">
                      {results.mlResults.overallScore}%
                    </div>
                    <p className="text-gray-600 mb-4">
                      You scored better than {Math.round(results.mlResults.overallScore * 0.8)}% of users
                    </p>
                    <div className="bg-gray-200 rounded-full h-4 mb-2">
                      <div 
                        className="bg-blue-600 h-4 rounded-full transition-all duration-1000"
                        style={{ width: `${results.mlResults.overallScore}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={200}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <span>Cognitive Assessment</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-purple-600 mb-2">
                      {results.mlResults.iqScore}
                    </div>
                    <p className="text-gray-600 mb-4">
                      Estimated IQ Score
                    </p>
                    <div className="text-sm text-gray-500">
                      Confidence: {Math.round(results.mlResults.confidence * 100)}%
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          <FadeIn delay={300}>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Skill Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {results.skillBreakdown.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-gray-600">{Math.round(skill.level)}%</span>
                      </div>
                      <Progress value={skill.level} className="h-3" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={400}>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>AI Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {results.mlResults.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={500}>
            <div className="text-center space-x-4">
              <Button size="lg" asChild>
                <a href="/courses">
                  Browse Recommended Courses
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/dashboard">
                  Go to Dashboard
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>
        <Footer />
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <FadeIn>
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Skills Assessment
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Take our comprehensive 10-question assessment to evaluate your technical skills 
                and receive personalized course recommendations powered by AI.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>What to Expect</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">30 Minutes</h3>
                    <p className="text-sm text-gray-600">
                      Complete assessment at your own pace
                    </p>
                  </div>
                  <div className="text-center">
                    <Target className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">10 Questions</h3>
                    <p className="text-sm text-gray-600">
                      Carefully curated technical questions
                    </p>
                  </div>
                  <div className="text-center">
                    <Award className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">AI Analysis</h3>
                    <p className="text-sm text-gray-600">
                      Get detailed insights and recommendations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={200}>
            <Card>
              <CardHeader>
                <CardTitle>Assessment Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['JavaScript/React', 'Programming Fundamentals', 'Web Development', 'Algorithms', 'Database Design', 'Machine Learning'].map((topic) => (
                    <div key={topic} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{topic}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="text-center mt-8">
              <Button size="lg" onClick={handleStartAssessment} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Brain className="w-5 h-5 mr-2" />
                Start Assessment
              </Button>
            </div>
          </FadeIn>
        </div>
        <Footer />
      </div>
    );
  }

  const question = ASSESSMENT_QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / ASSESSMENT_QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Header */}
        <FadeIn>
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-600">
                    Question {currentQuestion + 1} of {ASSESSMENT_QUESTIONS.length}
                  </span>
                  <div className="flex items-center space-x-2 text-red-600">
                    <Clock className="w-4 h-4" />
                    <span className="font-mono">{formatTime(timeLeft)}</span>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {Math.round(progress)}% Complete
                </div>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>
        </FadeIn>

        {/* Question Card */}
        <FadeIn key={currentQuestion}>
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">
                  {question.text}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    question.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {question.difficulty}
                  </span>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {question.category}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <RadioGroup value={currentAnswer} onValueChange={handleAnswerChange}>
                {question.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Navigation */}
        <FadeIn>
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePreviousQuestion}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <Button
              onClick={handleNextQuestion}
              disabled={!currentAnswer}
              className={currentQuestion === ASSESSMENT_QUESTIONS.length - 1 ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              {currentQuestion === ASSESSMENT_QUESTIONS.length - 1 ? 'Submit Assessment' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </FadeIn>

        {timeLeft < 300 && (
          <FadeIn>
            <Alert className="mt-4 border-red-200 bg-red-50">
              <Clock className="w-4 h-4" />
              <AlertDescription className="text-red-800">
                Warning: Only {formatTime(timeLeft)} remaining! The assessment will auto-submit when time expires.
              </AlertDescription>
            </Alert>
          </FadeIn>
        )}
      </div>
      <Footer />
    </div>
  );
}