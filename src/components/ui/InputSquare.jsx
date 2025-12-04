const InputSquare = ({ letter }) => {
  return (
    <div className="bg-[#59A985] w-150 aspect-square flex justify-center items-center text-6xl line-height-[1.5rem] font-bold rounded-lg">
      <span>{letter}</span>
    </div>
  );
};

export default InputSquare;
