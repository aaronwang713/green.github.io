export type Course = {
  title: string;
  imageUrl: string;
  summary: string;
};

export type Teacher = {
  name: string;
  title: string;
  imageUrl: string;
  bio: string;
};

export type JoinFormData = {
  name: string;
  phone: string;
  email: string;
  age: string;
  region: string;
  occupation: string;
  experience: string;
  course: string;
  note: string;
};
