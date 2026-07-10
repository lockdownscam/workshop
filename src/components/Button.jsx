const Button = ({ title }) => {
  return (
    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
      {title}
    </button>
  );
};

export default Button;