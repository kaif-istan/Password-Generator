import { useCallback, useRef, useState, type ChangeEvent, useEffect } from "react";
import "./App.css";

const App = () => {
  const [length, setLength] = useState<number>(8);
  const [numAllow, setNumAllow] = useState<boolean>(false);
  const [charAllow, setCharAllow] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");

  const passwordGenerator = useCallback((): void => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numAllow) {
      str += "0123456789"
    }
    if (charAllow) {
      str += "!@#$%^&*-_+=[]{}~`"
    }

    for(let i=0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    
    setPassword(pass)
  }, [length, numAllow, charAllow])

  // Call password generator inside of useEffect
  useEffect(() => {
    passwordGenerator()
  }, [length, numAllow, charAllow, passwordGenerator])



  // Password ref
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleRangeChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setLength(Number(e.target.value));
  };

  const handleCharChange = (): void => {
    setCharAllow((p) => !p);
  };

  const copyPasswordToClipboard = useCallback((): void => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 16);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <div className="flex justify-center items-center h-screen bg-[#374151]">
      <div className="w-full max-w-lg  mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        <h1 className="text-4xl text-center text-white mb-4 ">
          Password Generator
        </h1>
        {/* // Input field and copy button */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 font-bold text-[#000000] bg-white"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
          >
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          {/* Range input */}
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={16}
              value={length}
              className="cursor-pointer"
              onChange={(e) => handleRangeChange(e)}
            />
            <label>Length: {length}</label>
          </div>
          {/* Checkbox: Numbers */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numAllow}
              id="numberInput"
              onChange={(): void => setNumAllow((prev) => !prev)}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          {/* Character checkbox */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={charAllow}
              id="CharInput"
              onChange={handleCharChange}
            />
            <label htmlFor="CharInput">Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
