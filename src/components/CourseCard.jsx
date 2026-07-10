import Badge from "./Badge";
import Rating from "./Rating";
import Button from "./Button";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 duration-300">

      <img
        src={course.image}
        alt={course.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5 space-y-3">

        {course.bestseller && (
          <Badge text="Best Seller" />
        )}

        <h2 className="text-xl font-bold text-white">
          {course.title}
        </h2>

        <p className="text-gray-400">
          {course.description}
        </p>

        <p className="text-gray-300">
          👨‍🏫 {course.instructor}
        </p>

        <p className="text-gray-300">
          📚 {course.category}
        </p>

        <p className="text-gray-300">
          🎯 {course.difficulty}
        </p>

        <p className="text-gray-300">
          ⏳ {course.duration}
        </p>

        <Rating rating={course.rating}/>

        <p className="text-gray-300">
          👨‍🎓 {course.students} Students
        </p>

        <div className="flex justify-between items-center">

          <span className="text-green-400 text-2xl font-bold">
            {course.price}
          </span>

        </div>

        <Button title="Enroll Now"/>
      </div>
    </div>
  );
};

export default CourseCard;
