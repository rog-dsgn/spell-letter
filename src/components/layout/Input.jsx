import { useCallback, useEffect, useRef } from "react";
import Divider from "../ui/Divider";

const InputUI = ({ letter, setLetter, verifyLetter }) => {
  const inputRef = useRef(null);

  const handleSubmit = useCallback(
    (e) => {
      if (e) e.preventDefault();

      verifyLetter(letter);
      setLetter("");
      inputRef.current.focus();
    },
    [letter, verifyLetter, setLetter]
  );

  useEffect(() => {
    if (letter !== "") {
      verifyLetter(letter);
      setLetter("");
      inputRef.current.focus();
    }
  }, [letter, verifyLetter, setLetter]);

  return (
    <form
      onSubmit={handleSubmit}
      className="text-[#212121] flex flex-col justify-center items-center w-full h-0
       text-6xl line-height-[1.5rem] font-bold rounded-full"
    >
      <label className="flex flex-col justify-center items-center gap-1">
        <div className="flex flex-col justify-center items-center mb-8">
          <span className="text-[#E6D3A7] text-[8pt]">Spell a letter or</span>
          <span className="text-[#E6D3A7] text-[8pt]">
            Click here to open your
          </span>
          <span className="text-[#E6D3A7] text-[8pt]">keyboard</span>
        </div>
        <input
          className="text-center outline-0 bg-[#E6D3A7] rounded-full w-32 h-0"
          type="text"
          name="letter"
          maxLength="1"
          required
          onChange={(e) => setLetter(e.target.value)}
          value={letter}
          ref={inputRef}
          autoFocus={true}
        />
      </label>
    </form>
  );
};

export default InputUI;
