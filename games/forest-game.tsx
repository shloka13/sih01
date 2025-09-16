"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TreePine, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { Button } from "@/component/ui/button";
import { Slider } from "@/component/ui/slider";
import { Progress } from "@/component/ui/progress";

const MEDITATION_DURATION = 5 * 60; // 5 minutes
const FOREST_SOUND = "/midnight-forest-184304.mp3"; // must be in /public

export function ForestGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(MEDITATION_DURATION);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio
  useEffect(() => {
    const audio = new Audio(FOREST_SOUND);
    audio.loop = true;
    audio.volume = volume / 100;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  // Timer / progress
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          setIsPlaying(false);
          setProgress(100);
          return 0;
        }
        const next = prev - 1;
        setProgress(((MEDITATION_DURATION - next) / MEDITATION_DURATION) * 100);
        return next;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isPlaying]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Playback failed:", err);
      }
    }
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl mx-auto p-6 gap-12">
      {/* Tree animation */}
      <div className="relative w-64 h-64 md:w-72 md:h-72 flex-shrink-0">
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl" />
          <div className="absolute inset-0 flex items-center justify-center">
            <TreePine className="w-32 h-32 text-green-600 drop-shadow-md" />
          </div>
        </motion.div>
      </div>

      {/* Controls panel */}
      <div className="flex-1 max-w-xl w-full bg-background/90 backdrop-blur rounded-2xl p-8 flex flex-col gap-6 shadow-lg">
        {/* Timer */}
        <div className="flex justify-between text-lg text-muted-foreground font-medium">
          <span>{formatTime(timeLeft)}</span>
          <span>{formatTime(MEDITATION_DURATION)}</span>
        </div>

        {/* Progress bar */}
        <Progress value={progress} className="h-3 rounded-full" />

        {/* Play/Pause button */}
        <div className="flex justify-center">
          <Button
            onClick={togglePlay}
            variant="default"
            size="lg"
            className="rounded-full w-20 h-20 flex items-center justify-center bg-green-600 hover:bg-green-700"
          >
            {isPlaying ? <Pause className="w-7 h-7 text-white" /> : <Play className="w-7 h-7 text-white" />}
          </Button>
        </div>

        {/* Volume */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground font-medium">
            <span>Volume</span>
            <span>{volume}%</span>
          </div>
          <div className="flex items-center gap-3">
            {volume === 0 ? (
              <VolumeX className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Volume2 className="w-5 h-5 text-muted-foreground" />
            )}
            <Slider value={[volume]} onValueChange={(v) => setVolume(v[0])} max={100} step={1} className="flex-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
