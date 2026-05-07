"use client";import ReactMarkdown from "react-markdown";

import { useState } from "react";

export default function Home() {
  const [resume, setResume] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const optimizeResume = async () => {
    setLoading(true);

    const response = await fetch("/api/resume", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ resume }),
    });

    const data = await response.json();

    setResult(data.result);
    setLoading(false);
  };

  return (
    <main
      style={{
        padding: "40px",
        maxWidth: "700px",
        margin: "0 auto",
        fontFamily: "Arial",
      }}
    >
      <h1>AI 简历优化助手</h1>

      <textarea
        placeholder="请输入你的简历内容..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        style={{
          width: "100%",
          height: "200px",
          padding: "10px",
          marginTop: "20px",
        }}
      />

      <button
        onClick={optimizeResume}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {loading ? "AI正在优化..." : "AI优化简历"}
      </button>

      {result && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #ccc",
            whiteSpace: "pre-wrap",
          }}
        >
          <h2>优化结果：</h2>
          <div className="prose border p-4 rounded bg-white">
  <ReactMarkdown>{result}</ReactMarkdown>
</div>
        </div>
      )}
    </main>
  );
}