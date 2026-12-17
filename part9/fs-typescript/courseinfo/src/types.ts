interface CoursePartBase {
  name: string;
  exerciseCount: number;
}

interface CoursePartBasic extends CoursePartBase {
  kind: 'basic';
  description: string;
}

interface CoursePartGroup extends CoursePartBase {
  kind: 'group';
  groupProjectCount: number;
}

interface CoursePartBackground extends CoursePartBase {
  kind: 'background';
  description: string;
  backgroundMaterial: string;
}

interface CoursePartSpecial extends CoursePartBase {
  kind: 'special';
  description: string;
  requirements: string[];
}

export type CoursePart =
  | CoursePartBasic
  | CoursePartGroup
  | CoursePartBackground
  | CoursePartSpecial;
