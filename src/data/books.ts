 export interface Book {
  id: number;
  title: string;
  author: string;
  fileUrl: string;
  coverImageUrl: string;
}

export const books: Book[] = [
  {
    id: 1,
    title: "Mathematics 101",
    author: "John Doe",
    fileUrl: "/books/math101.pdf",
    coverImageUrl: "/covers/math101.jpg",
  },
  {
    id: 2,
    title: "Physics Basics",
    author: "Jane Smith",
    fileUrl: "/books/physics.pdf",
    coverImageUrl: "/covers/physics.jpg",
  },
];
