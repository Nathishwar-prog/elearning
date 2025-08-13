import { Course, Lesson, UserProgress, SkillAssessment } from '@/types';

export class CourseService {
  private static readonly COURSES_KEY = 'elearning_courses';
  private static readonly PROGRESS_KEY = 'elearning_progress';
  private static readonly ASSESSMENTS_KEY = 'elearning_assessments';

  static getCourses(): Course[] {
    try {
      const courses = localStorage.getItem(this.COURSES_KEY);
      return courses ? JSON.parse(courses) : this.getDefaultCourses();
    } catch {
      return this.getDefaultCourses();
    }
  }

  static saveCourses(courses: Course[]): void {
    localStorage.setItem(this.COURSES_KEY, JSON.stringify(courses));
  }

  static getDefaultCourses(): Course[] {
    const defaultCourses: Course[] = [
      {
        id: 'course_1',
        title: 'React Fundamentals',
        description: 'Learn the basics of React development including components, hooks, and state management.',
        instructorId: 'instructor_1',
        instructorName: 'Jane Smith',
        category: 'Web Development',
        difficultyLevel: 'beginner',
        duration: 480, // 8 hours
        price: 99.99,
        rating: 4.8,
        studentCount: 1247,
        createdAt: new Date().toISOString(),
        isPublished: true,
        thumbnailUrl: '/api/placeholder/400/225',
        tags: ['React', 'JavaScript', 'Frontend'],
        lessons: [
          {
            id: 'lesson_1_1',
            courseId: 'course_1',
            title: 'Introduction to React',
            contentType: 'video',
            videoUrl: '/api/placeholder/video',
            duration: 900, // 15 minutes
            orderIndex: 1,
            isFreePreview: true,
          },
          {
            id: 'lesson_1_2',
            courseId: 'course_1',
            title: 'Components and JSX',
            contentType: 'video',
            videoUrl: '/api/placeholder/video',
            duration: 1200, // 20 minutes
            orderIndex: 2,
            isFreePreview: false,
          },
        ],
      },
      {
        id: 'course_2',
        title: 'Advanced TypeScript',
        description: 'Master advanced TypeScript concepts including generics, decorators, and advanced types.',
        instructorId: 'instructor_1',
        instructorName: 'Jane Smith',
        category: 'Programming',
        difficultyLevel: 'advanced',
        duration: 720, // 12 hours
        price: 149.99,
        rating: 4.9,
        studentCount: 856,
        createdAt: new Date().toISOString(),
        isPublished: true,
        thumbnailUrl: '/api/placeholder/400/225',
        tags: ['TypeScript', 'JavaScript', 'Advanced'],
        lessons: [
          {
            id: 'lesson_2_1',
            courseId: 'course_2',
            title: 'Advanced Type System',
            contentType: 'video',
            videoUrl: '/api/placeholder/video',
            duration: 1800, // 30 minutes
            orderIndex: 1,
            isFreePreview: true,
          },
        ],
      },
      {
        id: 'course_3',
        title: 'Machine Learning Basics',
        description: 'Introduction to machine learning concepts, algorithms, and practical applications.',
        instructorId: 'instructor_1',
        instructorName: 'Jane Smith',
        category: 'Data Science',
        difficultyLevel: 'intermediate',
        duration: 600, // 10 hours
        price: 199.99,
        rating: 4.7,
        studentCount: 643,
        createdAt: new Date().toISOString(),
        isPublished: true,
        thumbnailUrl: '/api/placeholder/400/225',
        tags: ['Machine Learning', 'Python', 'AI'],
        lessons: [
          {
            id: 'lesson_3_1',
            courseId: 'course_3',
            title: 'What is Machine Learning?',
            contentType: 'video',
            videoUrl: '/api/placeholder/video',
            duration: 1200, // 20 minutes
            orderIndex: 1,
            isFreePreview: true,
          },
        ],
      },
      {
        id: 'course_4',
        title: 'UI/UX Design Principles',
        description: 'Learn the fundamentals of user interface and user experience design.',
        instructorId: 'instructor_1',
        instructorName: 'Jane Smith',
        category: 'Design',
        difficultyLevel: 'beginner',
        duration: 360, // 6 hours
        price: 79.99,
        rating: 4.6,
        studentCount: 923,
        createdAt: new Date().toISOString(),
        isPublished: true,
        thumbnailUrl: '/api/placeholder/400/225',
        tags: ['UI', 'UX', 'Design', 'Figma'],
        lessons: [
          {
            id: 'lesson_4_1',
            courseId: 'course_4',
            title: 'Design Thinking Process',
            contentType: 'video',
            videoUrl: '/api/placeholder/video',
            duration: 900, // 15 minutes
            orderIndex: 1,
            isFreePreview: true,
          },
        ],
      },
    ];

    this.saveCourses(defaultCourses);
    return defaultCourses;
  }

  static getUserProgress(userId: string): UserProgress[] {
    try {
      const progress = localStorage.getItem(`${this.PROGRESS_KEY}_${userId}`);
      return progress ? JSON.parse(progress) : [];
    } catch {
      return [];
    }
  }

  static saveUserProgress(userId: string, progress: UserProgress[]): void {
    localStorage.setItem(`${this.PROGRESS_KEY}_${userId}`, JSON.stringify(progress));
  }

  static getUserAssessments(userId: string): SkillAssessment[] {
    try {
      const assessments = localStorage.getItem(`${this.ASSESSMENTS_KEY}_${userId}`);
      return assessments ? JSON.parse(assessments) : [];
    } catch {
      return [];
    }
  }

  static saveUserAssessment(userId: string, assessment: SkillAssessment): void {
    const assessments = this.getUserAssessments(userId);
    assessments.push(assessment);
    localStorage.setItem(`${this.ASSESSMENTS_KEY}_${userId}`, JSON.stringify(assessments));
  }

  static getRecommendedCourses(userId: string): Course[] {
    const allCourses = this.getCourses();
    const userProgress = this.getUserProgress(userId);
    const userAssessments = this.getUserAssessments(userId);

    // Simple recommendation logic based on completed courses and assessments
    const completedCourseIds = userProgress
      .filter(p => p.completionPercentage >= 100)
      .map(p => p.courseId);

    // Filter out completed courses and return top recommended
    return allCourses
      .filter(course => !completedCourseIds.includes(course.id))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }
}