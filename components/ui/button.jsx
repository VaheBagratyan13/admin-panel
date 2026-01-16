"use client";
export default function Button({text, onClick, bgColor, textColor}) {
  return (
    <button onClick={onClick} className={`${bgColor} ${textColor} p-2 rounded-md border border-slate-300 px-4 py-2 hover:cursor-pointer shadow-md shadow-black/50 `}>
      {text}
    </button>
  )
}
