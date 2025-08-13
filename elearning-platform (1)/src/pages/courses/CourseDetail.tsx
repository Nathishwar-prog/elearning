import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FadeIn from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  Clock, 
  Users, 
  Star, 
  CheckCircle, 
  BookOpen, 
  Award,
  Share2,
  Heart,
  Download
} from 'lucide-react';
import { Course, Lesson, UserProgress } from '@/types';
import { CourseService } from '@/lib/courses';
import { AuthService } from '@/lib/auth';

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const courses = CourseService.getCourses();
    const foundCourse = courses.find(c => c.id === id);
    
    if (foundCourse) {
      setCourse(foundCourse);
      
      // Check if user is logged in and enrolled
      const { user } = AuthService.getStoredAuth();
      if (user) {
        const progress = CourseService.getUserProgress(user.id);
        const courseProgress = progress.filter(p => p.courseId === foundCourse.id);
        setUserProgress(courseProgress);
        setIsEnrolled(courseProgress.length > 0);
      }
    }
    
    setIsLoading(false);
  }, [id]);

  const handleEnroll = () => {
    const { user } = AuthService.getStoredAuth();
    if (!user) {
      navigate('/auth/login');
      return;
    }

    if (!course) return;

    // Create initial progress for all lessons
    const newProgress: UserProgress[] = course.lessons.map(lesson => ({
      id: `progress_${user.id}_${lesson.id}`,
      userId: user.id,
      courseId: course.id,
      lessonId: lesson.id,
      completionPercentage: 0,
      timeSpent: 0,
      lastAccessed: new Date().toISOString(),
      isCompleted: false,
      quizScores: {},
    }));

    const existingProgress = CourseService.getUserProgress(user.id);
    CourseService.saveUserProgress(user.id, [...existingProgress, ...newProgress]);
    
    setUserProgress(newProgress);
    setIsEnrolled(true);
  };

  const calculateOverallProgress = () => {
    if (userProgress.length === 0) return 0;
    const totalCompletion = userProgress.reduce((sum, p) => sum + p.completionPercentage, 0);
    return Math.round(totalCompletion / userProgress.length);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
    }
    return `${mins}m`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-64 bg-gray-300 rounded-lg mb-6"></div>
                <div className="h-40 bg-gray-300 rounded-lg"></div>
              </div>
              <div className="h-96 bg-gray-300 rounded-lg"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
            <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/courses">Browse Courses</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <FadeIn>
              <div className="mb-6">
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                  <Link to="/courses" className="hover:text-blue-600">Courses</Link>
                  <span>/</span>
                  <span>{course.category}</span>
                  <span>/</span>
                  <span className="text-gray-900">{course.title}</span>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {course.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-6">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <Badge className={getDifficultyColor(course.difficultyLevel)}>
                    {course.difficultyLevel.charAt(0).toUpperCase() + course.difficultyLevel.slice(1)}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{course.rating}</span>
                    <span className="text-gray-600">({course.studentCount} students)</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{formatDuration(course.duration)}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons.length} lessons</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-8">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback>
                      {course.instructorName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">Instructor</p>
                    <p className="text-gray-600">{course.instructorName}</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <Card className="mb-8">
                <CardHeader>
                  <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                        <Play className="w-6 h-6 mr-2" />
                        Preview Course
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </FadeIn>

            <FadeIn delay={200}>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>What you'll learn</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Master the fundamentals and advanced concepts</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Build real-world projects</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Industry best practices and patterns</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Get job-ready skills</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Tags</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {course.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="curriculum">
                  <Card>
                    <CardHeader>
                      <CardTitle>Course Content</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {course.lessons.map((lesson, index) => (
                          <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                                {index + 1}
                              </div>
                              <div>
                                <h4 className="font-medium">{lesson.title}</h4>
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  <span>{Math.round(lesson.duration / 60)} min</span>
                                  {lesson.isFreePreview && (
                                    <Badge variant="secondary" className="text-xs">Free Preview</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            {lesson.isFreePreview && (
                              <Button variant="outline" size="sm">
                                <Play className="w-4 h-4 mr-2" />
                                Preview
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews">
                  <Card>
                    <CardHeader>
                      <CardTitle>Student Reviews</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {[1, 2, 3].map((review) => (
                          <div key={review} className="border-b pb-6 last:border-b-0">
                            <div className="flex items-start space-x-4">
                              <Avatar>
                                <AvatarFallback>S{review}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-medium">Student {review}</h4>
                                  <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-gray-600">
                                  This course was excellent! The instructor explains concepts clearly 
                                  and the hands-on projects really helped solidify my understanding.
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </FadeIn>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <FadeIn delay={300}>
              <div className="sticky top-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-blue-600 mb-2">
                        ${course.price}
                      </div>
                      <p className="text-gray-600">One-time payment</p>
                    </div>

                    {isEnrolled ? (
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Progress</span>
                            <span className="text-sm text-gray-600">{calculateOverallProgress()}%</span>
                          </div>
                          <Progress value={calculateOverallProgress()} className="h-2" />
                        </div>
                        <Button className="w-full" asChild>
                          <Link to={`/learn/${course.id}`}>
                            Continue Learning
                          </Link>
                        </Button>
                      </div>
                    ) : (
                      <Button className="w-full mb-4" onClick={handleEnroll}>
                        Enroll Now
                      </Button>
                    )}

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center justify-between">
                        <span>Duration</span>
                        <span>{formatDuration(course.duration)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Lessons</span>
                        <span>{course.lessons.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Students</span>
                        <span>{course.studentCount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Certificate</span>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </div>
                    </div>

                    <div className="border-t pt-4 mt-4">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Heart className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}