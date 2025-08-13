import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Clock, Users, Play } from 'lucide-react';
import { Course } from '@/types';
import FadeIn from '@/components/ui/fade-in';

interface CourseCardProps {
  course: Course;
  showPreview?: boolean;
}

export default function CourseCard({ course, showPreview = false }: CourseCardProps) {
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

  return (
    <FadeIn className="h-full">
      <Card className="group h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-blue-200">
        <CardHeader className="p-0">
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={course.thumbnailUrl}
              alt={course.title}
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            {showPreview && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button size="sm" className="bg-white/90 text-black hover:bg-white">
                  <Play className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-6">
          <div className="flex items-center justify-between mb-3">
            <Badge className={getDifficultyColor(course.difficultyLevel)}>
              {course.difficultyLevel.charAt(0).toUpperCase() + course.difficultyLevel.slice(1)}
            </Badge>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{course.rating}</span>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {course.title}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {course.description}
          </p>

          <div className="flex items-center space-x-2 mb-4">
            <Avatar className="w-6 h-6">
              <AvatarFallback className="text-xs">
                {course.instructorName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-gray-600">{course.instructorName}</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-4">
            {course.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(course.duration)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{course.studentCount.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-blue-600">
                ${course.price}
              </span>
              <span className="text-xs text-gray-500">One-time payment</span>
            </div>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link to={`/courses/${course.id}`}>
                View Course
              </Link>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </FadeIn>
  );
}