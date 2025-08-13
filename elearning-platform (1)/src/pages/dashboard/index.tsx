import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CourseCard from '@/components/courses/CourseCard';
import FadeIn from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  BookOpen,
  Trophy,
  Clock,
  TrendingUp,
  Play,
  Star,
  Target,
  Calendar,
  Bell,
  ArrowRight,
  Brain,
  Award,
  Users,
  CheckCircle
} from 'lucide-react';
import { User, Course, UserProgress, Notification } from '@/types';
import { AuthService } from '@/lib/auth';
import { CourseService } from '@/lib/courses';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [userProgress, setUserProgress] = useState<UserProgress[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { user: storedUser } = AuthService.getStoredAuth();
    if (!storedUser) {
      router.push('/auth/login');
      return;
    }

    setUser(storedUser);

    // Get user's enrolled courses and progress
    const allCourses = CourseService.getCourses();
    const progress = CourseService.getUserProgress(storedUser.id);
    const enrolledCourseIds = [...new Set(progress.map(p => p.courseId))];
    const enrolled = allCourses.filter(course => enrolledCourseIds.includes(course.id));
    const recommended = CourseService.getRecommendedCourses(storedUser.id);

    setEnrolledCourses(enrolled);
    setRecommendedCourses(recommended);
    setUserProgress(progress);

    // Mock notifications
    setNotifications([
      {
        id: '1',
        userId: storedUser.id,
        title: 'New Course Available',
        message: 'Check out our latest course on Advanced React',
        type: 'course_update',
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        userId: storedUser.id,
        title: 'Achievement Unlocked',
        message: 'You completed your first assessment!',
        type: 'achievement',
        isRead: false,
        createdAt: new Date().toISOString(),
      },
    ]);

    setIsLoading(false);
  }, [router]);

  const calculateOverallProgress = (courseId: string) => {
    const courseProgress = userProgress.filter(p => p.courseId === courseId);
    if (courseProgress.length === 0) return 0;
    const totalCompletion = courseProgress.reduce((sum, p) => sum + p.completionPercentage, 0);
    return Math.round(totalCompletion / courseProgress.length);
  };

  const getRecentActivity = () => {
    return userProgress
      .sort((a, b) => new Date(b.lastAccessed).getTime() - new Date(a.lastAccessed).getTime())
      .slice(0, 5);
  };

  const getTotalTimeSpent = () => {
    return userProgress.reduce((total, p) => total + p.timeSpent, 0);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-300 rounded-lg"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-64 bg-gray-300 rounded-lg"></div>
              </div>
              <div className="h-96 bg-gray-300 rounded-lg"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FadeIn>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {user.firstName}! 👋
            </h1>
            <p className="text-xl text-gray-600">
              Ready to continue your learning journey?
            </p>
          </div>
        </FadeIn>

        {/* Stats Cards */}
        <FadeIn delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100">Courses Enrolled</p>
                    <p className="text-3xl font-bold">{enrolledCourses.length}</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100">Total Study Time</p>
                    <p className="text-3xl font-bold">{formatTime(getTotalTimeSpent())}</p>
                  </div>
                  <Clock className="w-8 h-8 text-green-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100">Achievements</p>
                    <p className="text-3xl font-bold">12</p>
                  </div>
                  <Trophy className="w-8 h-8 text-purple-200" />
                </div>
              </CardContent>
            </Card>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            {enrolledCourses.length > 0 && (
              <FadeIn delay={200}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Play className="w-5 h-5" />
                      <span>Continue Learning</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {enrolledCourses.slice(0, 2).map((course) => (
                        <div key={course.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                          <img
                            src={course.thumbnailUrl}
                            alt={course.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{course.title}</h3>
                            <p className="text-gray-600 text-sm">{course.instructorName}</p>
                            <div className="mt-2">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-gray-600">Progress</span>
                                <span className="text-sm font-medium">{calculateOverallProgress(course.id)}%</span>
                              </div>
                              <Progress value={calculateOverallProgress(course.id)} className="h-2" />
                            </div>
                          </div>
                          <Button asChild>
                            <Link href={`/learn/${course.id}`}>
                              Continue
                            </Link>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            )}

            {/* Take Skill Assessment CTA */}
            <FadeIn delay={250}>
              <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Ready for a Skills Assessment?</h3>
                      <p className="text-indigo-100 mb-4">
                        Discover your strengths and get personalized course recommendations
                      </p>
                      <Button className="bg-white text-indigo-600 hover:bg-gray-100" asChild>
                        <Link href="/assessment">
                          <Brain className="w-4 h-4 mr-2" />
                          Take Assessment
                        </Link>
                      </Button>
                    </div>
                    <div className="hidden md:block">
                      <Brain className="w-16 h-16 text-indigo-200" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Recommended Courses */}
            <FadeIn delay={300}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5" />
                      <span>Recommended for You</span>
                    </CardTitle>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/courses">
                        View All
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendedCourses.slice(0, 2).map((course) => (
                      <div key={course.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-3 mb-3">
                          <img
                            src={course.thumbnailUrl}
                            alt={course.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{course.title}</h4>
                            <p className="text-gray-600 text-xs">{course.instructorName}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{course.rating}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {course.difficultyLevel}
                          </Badge>
                        </div>
                        <Button size="sm" className="w-full" asChild>
                          <Link href={`/courses/${course.id}`}>
                            View Course
                          </Link>
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <FadeIn delay={400}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {getRecentActivity().slice(0, 3).map((activity, index) => {
                      const course = enrolledCourses.find(c => c.id === activity.courseId);
                      return (
                        <div key={activity.id} className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{course?.title || 'Unknown Course'}</p>
                            <p className="text-xs text-gray-600">
                              {Math.round(activity.completionPercentage)}% complete
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    {getRecentActivity().length === 0 && (
                      <p className="text-sm text-gray-600 text-center py-4">
                        No recent activity yet. Start learning!
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Notifications */}
            <FadeIn delay={500}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Notifications</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {notifications.slice(0, 3).map((notification) => (
                      <div key={notification.id} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.isRead ? 'bg-gray-300' : 'bg-blue-500'
                        }`} />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium">{notification.title}</h4>
                          <p className="text-xs text-gray-600">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Learning Goals */}
            <FadeIn delay={600}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span>This Week's Goals</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Complete 2 lessons</span>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Study for 5 hours</span>
                      <div className="text-xs text-gray-600">3/5 hours</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Take skill assessment</span>
                      <Button size="sm" variant="outline" asChild>
                        <Link href="/assessment">Start</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}