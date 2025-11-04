"use client";

import React, { useState, useEffect, useRef } from "react";
import FloatingBalloons from "@/components/floating-balloons";
import Confetti from "@/components/confetti";
import BirthdayCard from "@/components/birthday-card";
import DraggableCardDemo from "@/components/draggable-card-demo-2";

// 主页面组件，渲染生日贺卡应用的主要内容
export default function Home() {
  // 卡片打开状态 - 控制生日卡片是否展开
  const [isOpen, setIsOpen] = useState(false);

  // 彩纸特效状态 - 控制是否显示庆祝彩纸效果
  const [showConfetti, setShowConfetti] = useState(false);

  // 音乐播放状态
  const [isPlaying, setIsPlaying] = useState(false);

  // 音频引用
  const audioRef = useRef<HTMLAudioElement>(null);

  // 处理打开卡片的函数
  const handleOpenCard = () => {
    // 设置卡片为打开状态
    setIsOpen(true);
    // 触发彩纸特效
    setShowConfetti(true);
    // 3秒后自动关闭彩纸特效
    setTimeout(() => setShowConfetti(false), 3000);

    // 自动播放音乐
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("自动播放失败:", error);
        });
    }
  };

  // 切换音乐播放状态
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // 页面加载时尝试自动播放
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      // 尝试自动播放
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("自动播放被阻止:", error);
            setIsPlaying(false);
          });
      }
    }
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* 音频元素 - 循环播放背景音乐 */}
      <audio ref={audioRef} loop preload="auto">
        {/* 请确保在 public 目录下放置一个名为 background-music.mp3 的音乐文件 */}
        <source src="/background-music.mp3" type="audio/mpeg" />
        您的浏览器不支持音频元素。
      </audio>

      {/* 音乐控制按钮 */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-all duration-300"
        aria-label={isPlaying ? "暂停音乐" : "播放音乐"}
      >
        {isPlaying ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        )}
      </button>

      {/* 可拖拽卡片演示 - 使用新的 DraggableCardDemo 组件 */}
      <DraggableCardDemo />

      {/* 浮动气球背景 - 为页面添加动态装饰效果 */}
      <FloatingBalloons />

      {/* 彩纸特效 - 当showConfetti为true时显示 */}
      {showConfetti && <Confetti />}

      {/* 生日卡片容器 - 响应式布局，限制最大宽度 */}
      <div className="w-full max-w-2xl">
        {/* 生日卡片组件 - 接收打开状态和打开回调函数作为props */}
        <BirthdayCard isOpen={isOpen} onOpen={handleOpenCard} />
      </div>
    </main>
  );
}
