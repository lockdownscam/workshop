const Badge = ({ text }) => {
  return (
    <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
      {text}
    </span>
  );
};

export default Badge;