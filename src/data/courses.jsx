import react from "../assets/react.jpg";
import js from "../assets/js.jpg";
import uiux from "../assets/uiux.jpg";
import python from "../assets/python.jpg";
import node from "../assets/node.jpg";
import figma from "../assets/figma.jpg";
import ai from "../assets/ai.jpg";
import git from "../assets/git.jpg";

const courses = [
  {
    id: 1,
    image: react,
    title: "React for Beginners",
    instructor: "John Smith",
    category: "Web Development",
    difficulty: "Beginner",
    duration: "12 Hours",
    rating: 4.9,
    students: "12,400",
    price: "$39",
    bestseller: true,
    description: "Learn React from scratch by building real projects."
  },
  {
    id: 2,
    image: js,
    title: "JavaScript Mastery",
    instructor: "Sarah Wilson",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "18 Hours",
    rating: 4.8,
    students: "20,000",
    price: "$45",
    bestseller: false,
    description: "Master modern JavaScript with practical examples."
  },
  {
    id: 3,
    image: uiux,
    title: "UI/UX Design",
    instructor: "Emma Brown",
    category: "Design",
    difficulty: "Beginner",
    duration: "10 Hours",
    rating: 4.7,
    students: "8,900",
    price: "$35",
    bestseller: true,
    description: "Create beautiful and user-friendly interfaces."
  },
  {
    id: 4,
    image: python,
    title: "Python Programming",
    instructor: "David Lee",
    category: "Programming",
    difficulty: "Beginner",
    duration: "20 Hours",
    rating: 4.9,
    students: "25,000",
    price: "$49",
    bestseller: true,
    description: "Learn Python with hands-on coding exercises."
  },
  {
    id: 5,
    image: node,
    title: "Node.js Bootcamp",
    instructor: "Michael Scott",
    category: "Backend",
    difficulty: "Intermediate",
    duration: "15 Hours",
    rating: 4.6,
    students: "7,400",
    price: "$42",
    bestseller: false,
    description: "Build powerful backend applications using Node.js."
  },
  {
    id: 6,
    image: figma,
    title: "Figma Essentials",
    instructor: "Sophia White",
    category: "Design",
    difficulty: "Beginner",
    duration: "8 Hours",
    rating: 4.8,
    students: "6,700",
    price: "$29",
    bestseller: false,
    description: "Learn modern UI design using Figma."
  },
  {
    id: 7,
    image: ai,
    title: "AI Bootcamp",
    instructor: "Chris Evans",
    category: "Artificial Intelligence",
    difficulty: "Advanced",
    duration: "22 Hours",
    rating: 5.0,
    students: "14,000",
    price: "$69",
    bestseller: true,
    description: "Build AI-powered applications using modern tools."
  },
  {
    id: 8,
    image: git,
    title: "Git & GitHub",
    instructor: "Alex Carter",
    category: "Development Tools",
    difficulty: "Beginner",
    duration: "6 Hours",
    rating: 4.7,
    students: "17,300",
    price: "$25",
    bestseller: false,
    description: "Version control made easy for developers."
  }
];

export default courses;
