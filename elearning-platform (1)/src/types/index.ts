// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'instructor' | 'admin';
  profileImage?: string;
  createdAt: string;
  isActive: boolean;
  emailVerified: boolean;
}

export interface UserProfile {
  userId: string;
  bio?: string;
  skills: string[];
  learningGoals: string[];
  preferredLanguage: string;
  timezone: string;
  notificationSettings: {
    email: boolean;
    push: boolean;
    courseUpdates: boolean;
    achievements: boolean;
  };
}

// Course Types
export interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  instructorName: string;
  category: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  price: number;
  rating: number;
  studentCount: number;
  createdAt: string;
  isPublished: boolean;
  thumbnailUrl: string;
  tags: string[];
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  contentType: 'video' | 'text' | 'quiz' | 'interactive';
  videoUrl?: string;
  textContent?: string;
  duration: number; // in seconds
  orderIndex: number;
  isFreePreview: boolean;
  quiz?: Quiz;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  passingScore: number;
  timeLimit: number; // in minutes
  maxAttempts: number;
  questions: Question[];
}

export interface Question {
  id: string;
  quizId: string;
  questionText: string;
  type: 'multiple_choice' | 'true_false' | 'fill_blank';
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

// Assessment Types
export interface SkillAssessment {
  id: string;
  userId: string;
  assessmentType: string;
  questions: AssessmentQuestion[];
  answers: AssessmentAnswer[];
  mlResults?: MLResults;
  skillBreakdown?: SkillBreakdown;
  completionDate: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  type: 'multiple_choice' | 'coding' | 'scenario';
  options: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
}

export interface AssessmentAnswer {
  questionId: string;
  answer: string;
  timeSpent: number;
}

export interface MLResults {
  overallScore: number;
  iqScore: number;
  confidence: number;
  recommendations: string[];
}

export interface SkillBreakdown {
  skills: {
    name: string;
    level: number;
    confidence: number;
  }[];
}

// Progress Types
export interface UserProgress {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completionPercentage: number;
  timeSpent: number; // in seconds
  lastAccessed: string;
  isCompleted: boolean;
  quizScores: { [quizId: string]: number };
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'course_update' | 'achievement' | 'reminder' | 'system';
  isRead: boolean;
  createdAt: string;
  scheduledAt?: string;
}

// Admin Types
export interface AdminDashboard {
  userStats: {
    totalUsers: number;
    activeUsers: number;
    newUsersThisMonth: number;
    userGrowth: number;
  };
  courseStats: {
    totalCourses: number;
    publishedCourses: number;
    totalEnrollments: number;
    averageRating: number;
  };
  revenueStats: {
    monthlyRevenue: number;
    totalRevenue: number;
    revenueGrowth: number;
  };
  systemHealth: {
    uptime: number;
    responseTime: number;
    errorRate: number;
  };
}

// Filter Types
export interface CourseFilters {
  category?: string;
  difficulty?: string;
  duration?: string;
  rating?: number;
  price?: string;
  search?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// Animation Types
export interface FadeInProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
}