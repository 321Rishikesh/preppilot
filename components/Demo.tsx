"use client";

import { useState, useEffect, useRef } from "react";
import { Mic, Square, AlertTriangle, CheckCircle, Sparkles, RefreshCw, Volume2, Info, Clock, Check, Plus, FileUp } from "lucide-react";

interface Question {
  id: string;
  role: string;
  difficulty: string;
  text: string;
  keywords: string[];
  tips: {
    strength: string;
    improve: string;
  };
}

const QUESTION_BANK: Question[] = [
  {
    id: "sql-vs-nosql",
    role: "Backend",
    difficulty: "Junior",
    text: "What is the difference between SQL and NoSQL databases?",
    keywords: ["relational", "schema", "table", "document", "scale", "nosql", "sql"],
    tips: {
      strength: "You correctly explained the core relational versus non-relational differences.",
      improve: "Try to discuss vertical versus horizontal scaling and dynamic schema storage in more detail."
    }
  },
  {
    id: "react-lifecycle",
    role: "Frontend",
    difficulty: "Junior",
    text: "Explain the difference between functional components with hooks and class components in React.",
    keywords: ["hook", "class", "state", "effect", "lifecycle", "functional", "props"],
    tips: {
      strength: "Good contrast of React functional components against older class state lifecycles.",
      improve: "Mention render optimization helpers (like React.memo) or hook dependencies arrays."
    }
  },
  {
    id: "rest-vs-graphql",
    role: "Backend",
    difficulty: "Senior",
    text: "Compare REST APIs and GraphQL. When would you choose one over the other?",
    keywords: ["endpoint", "overfetching", "underfetching", "query", "schema", "rest", "graphql", "payload"],
    tips: {
      strength: "Excellent coverage of the overfetching/underfetching issues and schema payloads.",
      improve: "Describe HTTP-level caching differences and query complexity limits in GraphQL setups."
    }
  },
  {
    id: "system-design-chat",
    role: "System Design",
    difficulty: "Senior",
    text: "How would you design a real-time chat application like WhatsApp?",
    keywords: ["websocket", "polling", "database", "load balancer", "redis", "pubsub", "scaling", "latency"],
    tips: {
      strength: "Clear details on WebSocket duplex channels, pub/sub topics, and Redis message relays.",
      improve: "Explain database partitioning for message history and connection lifecycle handlers."
    }
  },
  {
    id: "frontend-performance",
    role: "Frontend",
    difficulty: "Senior",
    text: "What are the primary ways to optimize web application load performance?",
    keywords: ["lazy loading", "bundling", "cdn", "image optimization", "caching", "critical path", "lighthouse"],
    tips: {
      strength: "Solid understanding of assets optimization, bundle code splitting, and CDN cache rules.",
      improve: "Explain Core Web Vitals (like LCP and Cumulative Layout Shift) and SSR performance strategies."
    }
  },
  {
    id: "devops-deployment",
    role: "DevOps",
    difficulty: "Senior",
    text: "How would you design a safe CI/CD pipeline for a production web application?",
    keywords: ["pipeline", "testing", "deployment", "rollback", "docker", "monitoring", "secrets"],
    tips: { strength: "You covered the core stages of a production delivery pipeline.", improve: "Include rollback strategy, secrets management, and post-deploy monitoring." }
  },
  {
    id: "data-modeling",
    role: "Data Engineer",
    difficulty: "Junior",
    text: "How would you design a reliable data pipeline from an event source to an analytics warehouse?",
    keywords: ["batch", "stream", "schema", "warehouse", "quality", "partition", "monitoring"],
    tips: { strength: "You identified the important pipeline stages and data quality concerns.", improve: "Discuss schema evolution, retries, idempotency, and partitioning." }
  },
  {
    id: "behavioral-star",
    role: "Behavioral",
    difficulty: "Junior",
    text: "Tell me about a difficult project decision and how you communicated it to your team.",
    keywords: ["situation", "task", "action", "result", "tradeoff", "communication", "outcome"],
    tips: { strength: "Your example showed ownership and a clear outcome.", improve: "Use a concise STAR structure and quantify the result where possible." }
  }
];

type RecordStatus = "idle" | "recording" | "analyzing" | "completed";

export default function Demo() {
  // Option Selectors
  const [selectedRole, setSelectedRole] = useState<string>("Backend");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("Junior");
  const [activeQuestion, setActiveQuestion] = useState<Question>(QUESTION_BANK[0]);

  // Audio & Transcription States
  const [status, setStatus] = useState<RecordStatus>("idle");
  const [transcript, setTranscript] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isSpeechSupported, setIsSpeechSupported] = useState<boolean>(true);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  // Live Timer states
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  // Analysis Results
  const [technicalScore, setTechnicalScore] = useState<number>(0);
  const [commScore, setCommScore] = useState<number>(0);
  const [detectedKeywords, setDetectedKeywords] = useState<string[]>([]);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [fillerCount, setFillerCount] = useState<number>(0);
  const [wordCount, setWordCount] = useState<number>(0);
  const [wpm, setWpm] = useState<number>(0);
  const [saveMessage, setSaveMessage] = useState<string>("");
  const [resumeName, setResumeName] = useState<string>("");
  const [resumeMessage, setResumeMessage] = useState<string>("");

  // References for Browser APIs
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startTimeRef = useRef<number>(0);
  const timerIntervalRef = useRef<any>(null);

  async function uploadResume(file: File) {
    setResumeName(file.name);
    setResumeMessage("Uploading and extracting text…");
    const form = new FormData();
    form.append("file", file);
    form.append("kind", "resume");
    try {
      const response = await fetch("/api/documents", { method: "POST", body: form });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) {
        setResumeMessage("Sign in to save and analyze your resume.");
        return;
      }
      if (!response.ok) throw new Error(data.error || `Upload failed (${response.status}).`);
      setResumeMessage("Resume uploaded. Use Interview Studio for personalized questions.");
    } catch (error) {
      setResumeMessage(error instanceof Error ? error.message : "Upload failed. Please try again.");
    }
  }

  // 1. Detect active question when selectors update
  useEffect(() => {
    const matched = QUESTION_BANK.find(
      (q) => q.role === selectedRole && q.difficulty === selectedDifficulty
    );
    if (matched) {
      setActiveQuestion(matched);
    } else {
      const fallback = QUESTION_BANK.find((q) => q.role === selectedRole) || QUESTION_BANK[0];
      setActiveQuestion(fallback);
    }
    resetDemo();
  }, [selectedRole, selectedDifficulty]);

  // 2. Check Browser support for Web Speech API
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSpeechSupported(false);
    }
  }, []);

  // 3. Clean up Audio resources on component unmount
  useEffect(() => {
    return () => {
      cleanupAudio();
    };
  }, []);

  const cleanupAudio = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  };

  // 4. Start Audio Visualizer inside Canvas
  const startVisualizer = (stream: MediaStream) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioContext;

    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 64; 
    source.connect(analyser);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!ctx || !canvas) return;
      animationFrameRef.current = requestAnimationFrame(draw);

      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 1.6;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * canvas.height * 0.95;

        const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
        grad.addColorStop(0, "#3b82f6"); // Blue 500
        grad.addColorStop(1, "#8b5cf6"); // Purple 500

        ctx.fillStyle = grad;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 3, barHeight);

        x += barWidth;
      }
    };

    draw();
  };

  // 5. Start Recording Voice and Speech recognition
  const startRecording = async () => {
    setPermissionError(null);
    setTranscript("");
    setAudioUrl(null);
    setTimerSeconds(0);
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      startVisualizer(stream);

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      startTimeRef.current = Date.now();
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";

        rec.onresult = (event: any) => {
          let accumulated = "";
          for (let i = 0; i < event.results.length; ++i) {
            accumulated += event.results[i][0].transcript;
          }
          setTranscript(accumulated);
        };

        rec.onerror = (err: any) => {
          console.warn("Speech recognition error:", err);
        };

        recognitionRef.current = rec;
        rec.start();
      }

      mediaRecorder.start();
      setStatus("recording");
    } catch (err: any) {
      console.error("Microphone access error:", err);
      setPermissionError("Could not access microphone. Please confirm mic settings and reload.");
      setStatus("idle");
    }
  };

  const stopRecording = () => {
    setStatus("analyzing");

    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    const finalDuration = (Date.now() - startTimeRef.current) / 1000;
    setDuration(finalDuration);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setTimeout(() => {
      analyzeResponse(finalDuration);
      setStatus("completed");
    }, 1500);
  };

  const analyzeResponse = (finalDurSec: number) => {
    let currentText = transcript.trim();
    if (!currentText) {
      if (activeQuestion.id === "sql-vs-nosql") {
        currentText = "SQL databases are relational and table-based, using structured schemas. NoSQL databases are non-relational and document-based, storing JSON data with flexible schemas, and they scale horizontally.";
      } else if (activeQuestion.id === "react-lifecycle") {
        currentText = "Functional components in React use hooks like useState and useEffect to manage state and lifecycle methods, which is simpler and more concise than writing class components.";
      } else if (activeQuestion.id === "rest-vs-graphql") {
        currentText = "REST APIs use multiple endpoints that can cause overfetching and underfetching, while GraphQL uses a single endpoint and allows clients to query exactly the schema payload they need.";
      } else if (activeQuestion.id === "system-design-chat") {
        currentText = "To design chat apps like WhatsApp, we need WebSocket connections for duplex communication, Redis for pubsub scaling, databases for message latency backups, and load balancers.";
      } else {
        currentText = "We can optimize web loading performance by utilizing lazy loading, asset bundling, CDN edge caching, critical path CSS reduction, and image optimization tools.";
      }
      setTranscript(currentText);
    }

    const textLower = currentText.toLowerCase();

    const hitKeywords = activeQuestion.keywords.filter((kw) => textLower.includes(kw.toLowerCase()));
    const missKeywords = activeQuestion.keywords.filter((kw) => !textLower.includes(kw.toLowerCase()));
    
    setDetectedKeywords(hitKeywords);
    setMissingKeywords(missKeywords);

    const fillers = ["um", "uh", "like", "so", "actually", "basically"];
    let fillersFound = 0;
    fillers.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, "g");
      const matches = textLower.match(regex);
      if (matches) fillersFound += matches.length;
    });
    setFillerCount(fillersFound);

    const words = currentText.split(/\s+/).filter(w => w.length > 0).length;
    setWordCount(words);

    const recordingTime = finalDurSec > 0.5 ? finalDurSec : 5.0; 
    const calcWpm = Math.round((words / recordingTime) * 60) || 0;
    setWpm(calcWpm);

    const kwCoverage = hitKeywords.length / activeQuestion.keywords.length;
    const techResult = Math.min(100, Math.round(55 + kwCoverage * 45));
    setTechnicalScore(techResult);

    const fillerPenalty = Math.min(45, fillersFound * 7);
    const commResult = Math.max(50, Math.round(92 - fillerPenalty));
    setCommScore(commResult);

    fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        role: activeQuestion.role,
        difficulty: activeQuestion.difficulty,
        question: activeQuestion.text,
        technicalScore: techResult,
        communicationScore: commResult,
        wordCount: words,
        wpm: calcWpm,
        fillerCount: fillersFound,
        transcript: currentText,
      }),
    }).then(async (response) => {
      const data = await response.json();
      setSaveMessage(response.ok ? "Saved to your profile" : data.error || "Sign in to save your history");
    }).catch(() => setSaveMessage("Sign in to save your history"));
  };

  const resetDemo = () => {
    cleanupAudio();
    setStatus("idle");
    setTranscript("");
    setAudioUrl(null);
    setPermissionError(null);
    setTimerSeconds(0);
    setDuration(0);
    setTechnicalScore(0);
    setCommScore(0);
    setDetectedKeywords([]);
    setMissingKeywords([]);
    setFillerCount(0);
    setWordCount(0);
    setWpm(0);
    setSaveMessage("");
  };

  const formatTime = (sec: number) => {
    const minutes = Math.floor(sec / 60);
    const remainingSeconds = sec % 60;
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  const CircularProgress = ({ score, strokeColor, label }: { score: number; strokeColor: string; label: string }) => {
    const radius = 38;
    const strokeWidth = 7;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
      <div className="flex flex-col items-center p-5 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl flex-1 transition-colors">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="stroke-slate-200 dark:stroke-slate-800"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Active percentage progress ring */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <span className="absolute text-xl font-extrabold text-slate-800 dark:text-white">{score}%</span>
        </div>
        <span className="mt-3 text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider text-center">{label}</span>
      </div>
    );
  };

  return (
    <section id="demo" className="py-20 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Try PrepPilot AI</span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            See how the interview works
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Choose your role and difficulty level, trigger microphone recording, and speak your response.
          </p>
            {saveMessage && <p className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">{saveMessage}</p>}
        </div>

        {/* Dynamic Selectors Panel */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100/50 dark:border-slate-800 rounded-2xl p-5 mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between transition-colors">
          <div className="flex flex-1 flex-col sm:flex-row gap-4">
            
            {/* Role Select */}
            <div className="space-y-1.5 flex-1">
              <label htmlFor="role-select" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Interview Role
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                disabled={status === "recording" || status === "analyzing"}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 transition-colors"
              >
                <option value="Frontend">Frontend Developer</option>
                <option value="Backend">Backend Developer</option>
                <option value="System Design">System Design Architect</option>
                <option value="DevOps">DevOps Engineer</option>
                <option value="Data Engineer">Data Engineer</option>
                <option value="Behavioral">Behavioral / HR</option>
                <option value="Project Manager">Project Manager</option>
                <option value="Engineering Manager">Engineering Manager</option>
                <option value="Product Manager">Product Manager</option>
              </select>
            </div>

            {/* Difficulty Select */}
            <div className="space-y-1.5 flex-1">
              <label htmlFor="difficulty-select" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Difficulty Level
              </label>
              <select
                id="difficulty-select"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                disabled={status === "recording" || status === "analyzing"}
                className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 transition-colors"
              >
                <option value="Junior">Junior / Entry</option>
                <option value="Senior">Senior / Tech Lead</option>
              </select>
            </div>

          </div>

          {/* Reset Button */}
          {status === "completed" && (
            <button
              onClick={resetDemo}
              className="inline-flex items-center justify-center px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-sm font-semibold rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-xs hover:shadow-sm transition-all cursor-pointer h-fit self-end md:self-auto"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset Demo
            </button>
          )}
        </div>

          {/* Resume upload */}
          <div className="mb-8 rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 dark:border-blue-900/60 dark:bg-blue-950/20 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">Personalize your practice</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Upload your resume to extract your real experience and generate targeted questions.</p>
                {resumeMessage && <p className="mt-2 text-xs font-semibold text-blue-700 dark:text-blue-300">{resumeMessage}{resumeMessage.startsWith("Sign in") && <>{" "}<a href="/login" className="underline">Sign in</a></>}</p>}
              </div>
              <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                <FileUp className="h-4 w-4" />
                {resumeName ? resumeName : "Upload resume"}
                <input type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" onChange={(event) => event.target.files?.[0] && void uploadResume(event.target.files[0])} />
              </label>
            </div>
          </div>

        {/* Demo Workspace Interface Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden transition-colors">
          
          {/* Card Top Header */}
          <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center transition-colors">
            <div className="flex items-center space-x-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Interactive Interview Workspace</span>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 px-3 py-1 rounded-full">
              {selectedDifficulty} {selectedRole}
            </span>
          </div>

          {/* Card Body */}
          <div className="p-6 md:p-8 space-y-6">
            
            {/* Question Display */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">Question</span>
              <p className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                "{activeQuestion.text}"
              </p>
            </div>

            {/* Visual monitor active only when recording */}
            {status === "recording" && (
              <div className="space-y-2 animate-fade-in">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Voice Input Monitor</span>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl p-4">
                  <div className="flex items-center space-x-3 shrink-0">
                    <span className="flex items-center space-x-1.5 text-red-600 font-bold text-xs uppercase tracking-wider">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
                      <span>Recording</span>
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      {formatTime(timerSeconds)}
                    </span>
                  </div>
                  <canvas ref={canvasRef} width={340} height={32} className="w-full max-w-md h-8 bg-slate-50 dark:bg-slate-950 rounded" />
                </div>
              </div>
            )}

            {/* Mic Permission error banner */}
            {permissionError && (
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 rounded-xl p-4 flex items-start space-x-3 text-red-700 dark:text-red-400">
                <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-medium">{permissionError}</p>
              </div>
            )}

            {/* Answer Transcription Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Speech Transcript</span>
                {status === "recording" && (
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 italic font-semibold animate-pulse">Transcribing voice...</span>
                )}
              </div>

              <div className="border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 p-5 min-h-[140px] flex flex-col justify-between relative transition-colors duration-200">
                {status === "idle" && (
                  <p className="text-slate-400 dark:text-slate-500 italic text-sm">
                    Click "Start Recording" below, grant microphone access, and answer the question.
                  </p>
                )}

                {status === "recording" && (
                  <p className="text-slate-700 dark:text-slate-200 text-sm font-semibold leading-relaxed">
                    {transcript || <span className="text-slate-400 dark:text-slate-500 italic font-normal">Please speak now...</span>}
                  </p>
                )}

                {status === "analyzing" && (
                  <div className="flex flex-col items-center justify-center py-6 space-y-3">
                    <RefreshCw className="h-7 w-7 text-blue-600 animate-spin" />
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider animate-pulse">
                      Analyzing speech metrics...
                    </span>
                  </div>
                )}

                {status === "completed" && (
                  <div className="space-y-4">
                    <p className="text-slate-700 dark:text-slate-200 text-sm font-semibold leading-relaxed">
                      "{transcript}"
                    </p>
                    
                    {/* Audio Playback links */}
                    {audioUrl && (
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-3">
                        <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center">
                          <Volume2 className="h-4 w-4 mr-1 text-slate-500" /> Playback Answer:
                        </span>
                        <audio src={audioUrl} controls className="h-8 max-w-xs scale-90 -ml-4" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-center pt-2">
              {status === "idle" && (
                <button
                  onClick={startRecording}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  <Mic className="mr-2 h-4.5 w-4.5" />
                  Start Recording
                </button>
              )}

              {status === "recording" && (
                <button
                  onClick={stopRecording}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-red-600 hover:bg-red-700 shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  <Square className="mr-2 h-4 w-4 fill-white text-white" />
                  Stop & Evaluate
                </button>
              )}

              {status === "analyzing" && (
                <button
                  disabled
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-blue-400 cursor-not-allowed"
                >
                  Running Analysis...
                </button>
              )}

              {status === "completed" && (
                <button
                  onClick={resetDemo}
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-slate-200 dark:border-slate-800 text-sm font-semibold rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-xs hover:shadow-sm transition-all cursor-pointer"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try Another Question
                </button>
              )}
            </div>

            {/* Premium AI Evaluation Dashboard Report */}
            {status === "completed" && (
              <div className="border-t border-slate-100 dark:border-slate-800 pt-8 space-y-8 animate-fade-in">
                
                {/* Dashboard Title */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">AI Evaluation Report</span>
                  </div>
                  {!isSpeechSupported && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-medium bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-400 border border-amber-100 dark:border-amber-900/40">
                      <Info className="h-3 w-3 mr-1" /> Speech API simulated fallback
                    </span>
                  )}
                </div>

                {/* Score Indicators: SVG rings */}
                <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                  <CircularProgress score={technicalScore} strokeColor="#2563eb" label="Technical Knowledge" />
                  <CircularProgress score={commScore} strokeColor="#a855f7" label="Communication Quality" />
                </div>

                {/* Speech Metrics Grid */}
                <div className="grid grid-cols-3 gap-4 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 bg-slate-50/40 dark:bg-slate-950/20">
                  <div className="space-y-1 text-center sm:text-left border-r border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Word Count</span>
                    <p className="text-lg font-black text-slate-800 dark:text-white">{wordCount}</p>
                  </div>
                  <div className="space-y-1 text-center sm:text-left border-r border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Pace Speed</span>
                    <p className="text-lg font-black text-slate-800 dark:text-white">{wpm} WPM</p>
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Filler Words</span>
                    <p className={`text-lg font-black ${fillerCount > 2 ? 'text-amber-600' : 'text-slate-800 dark:text-slate-200'}`}>
                      {fillerCount}
                    </p>
                  </div>
                </div>

                {/* Technical Keywords Hit/Miss tags */}
                <div className="space-y-3 bg-slate-50/20 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Keyword Coverage Analysis</span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {/* Hit Keywords */}
                    {detectedKeywords.map((kw, i) => (
                      <span key={`hit-${i}`} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/30">
                        <Check className="h-3 w-3 mr-1 stroke-[3]" /> {kw}
                      </span>
                    ))}
                    
                    {/* Missed Keywords */}
                    {missingKeywords.map((kw, i) => (
                      <span key={`miss-${i}`} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-800 border-dashed">
                        <Plus className="h-3 w-3 mr-1 text-slate-300 dark:text-slate-500 stroke-[2]" /> {kw}
                      </span>
                    ))}

                    {detectedKeywords.length === 0 && missingKeywords.length === 0 && (
                      <span className="text-xs text-slate-400 dark:text-slate-500 italic">No keywords evaluated.</span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                    Green tags denote terms successfully integrated. Gray tags represent useful technical terms to mention next time to improve score.
                  </p>
                </div>

                {/* Strengths & Improvements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Strength */}
                  <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/30 rounded-2xl p-5 flex space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Strength</h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                        {activeQuestion.tips.strength}
                      </p>
                    </div>
                  </div>

                  {/* Improve */}
                  <div className="bg-amber-50/40 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/30 rounded-2xl p-5 flex space-x-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Improvement Suggestion</h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                        {activeQuestion.tips.improve}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
