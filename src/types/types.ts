export type CourseType = {
  _id: string;
  nameRU: string;
  nameEN: string;
  description: string;
  directions: string[];
  fitting: string[];
  difficulty: string;
  durationInDays: number;
  dailyDurationInMinutes: { from: number; to: number };
  workouts: string[];
};

export type ExerciseType = {
  _id: string;
  name: string;
  quantity: number;
};

export type WorkoutType = {
  _id: string;
  name: string;
  video: string;
  exercises: ExerciseType[];
};

export type UserType = {
  email: string;
  selectedCourses: string[];
};

export type WorkoutProgressType = {
  workoutId: string;
  workoutCompleted: boolean;
  progressData: number[];
};

export type CourseProgressType = {
  courseId: string;
  courseCompleted: boolean;
  workoutsProgress: WorkoutProgressType[];
};
