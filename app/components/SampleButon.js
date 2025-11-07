"use client";
const SampleButton = () => {
  return (
    <button
      className="bg-cyan-500 text-white p-2 mt-4 rounded-md"
      onClick={() => console.log("Button clicked")}
    >
      Sample Button
    </button>
  );
};

export default SampleButton;
