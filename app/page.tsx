"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<string[]>([]);

  const handleAdd = () => {
    if (!text.trim()) return;
    setItems([...items, text]);
    setText("");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold">お題メモ</h1>

      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="何か入力してみて"
          className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
        />
        <button
          onClick={handleAdd}
          className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold cursor-pointer"
        >
          追加
        </button>
      </div>

      <ul className="w-full max-w-sm space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          >
            {item}
          </li>
        ))}
      </ul>
    </main>
  );
}