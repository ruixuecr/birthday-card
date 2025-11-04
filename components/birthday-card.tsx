"use client";
import { Button } from "@/components/ui/button";
import { CometCard } from "@/components/ui/comet-card";

interface BirthdayCardProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function BirthdayCard({ isOpen, onOpen }: BirthdayCardProps) {
  return (
    <div className="flex justify-center items-center">
      {!isOpen ? (
        // Closed card state
        <div className="w-full max-w-md">
          <div
            className="relative h-96 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-2xl shadow-2xl cursor-pointer transform hover:scale-105 transition-transform duration-300 flex items-center justify-center p-8"
            onClick={onOpen}
          >
            {/* Decorative shapes */}
            <div className="absolute top-4 left-4 w-12 h-12 bg-yellow-300 rounded-full opacity-70 animate-pulse"></div>
            <div className="absolute top-8 right-6 w-8 h-8 bg-red-300 rounded-full opacity-60 animate-bounce"></div>
            <div
              className="absolute bottom-6 left-8 w-10 h-10 bg-green-300 rounded-full opacity-50 animate-pulse"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="absolute bottom-4 right-4 w-6 h-6 bg-orange-300 rounded-full opacity-70 animate-bounce"
              style={{ animationDelay: "0.3s" }}
            ></div>

            {/* Main content */}
            <div className="text-center z-10">
              <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg animate-pulse-scale">
                🎉
              </h1>
              <h2 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
                生日快乐！
              </h2>
              <p className="text-xl text-white drop-shadow-md mb-6">
                点击打开贺卡
              </p>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen();
                }}
                className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-8 py-3 text-lg"
              >
                打开惊喜
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // Opened card state - 使用 CometCard 组件显示图片
        <div className="w-full max-w-none -mt-5 mr-100">
          <CometCard className="w-[960px] h-[540px] rounded-3xl shadow-2xl">
            <div className="relative w-full h-full">
              {/* 图片 */}
              <img
                src="/card.png" // 确保路径正确（public文件夹下）
                className="w-[960px] h-[540px] object-cover rounded-2xl"
                alt="生日贺卡" // 添加alt属性，便于调试
              />
              {/* 调整后的叠加层（降低遮挡，保留文字可读性） */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 
                   bg-gradient-to-t from-black/0 to-transparent  // 渐变背景：底部轻微黑色，顶部透明
                   rounded-2xl"
              >
                <p className="text-xl md:text-2xl text-red-500 mb-4 drop-shadow-md">
                  祝我们的莫名老师
                </p>
                <h2
                  className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg"
                  style={{ color: "#db2777" }}
                >
                  生日快乐!
                </h2>
                <p
                  className="text-xl md:text-2xl mb-4 drop-shadow-md"
                  style={{ color: "#c026d3" }}
                >
                  永远年轻，工作顺利
                </p>
                <p
                  className="text-lg md:text-xl drop-shadow-md"
                  style={{ color: "#c026d3" }}
                >
                  希望明年的演唱会您能抢到票o(^▽^)o
                </p>
                <p
                  className="text-lg md:text-xl drop-shadow-md"
                  style={{ color: "#66ccff" }}
                ></p>
                <div className="mt-8 flex space-x-4">
                  <span className="text-4xl">🎉</span>
                  <span className="text-4xl">🎉</span>
                  <span className="text-4xl">🎉</span>
                </div>
              </div>
            </div>
          </CometCard>

          {/* 底部祝福语 */}
        </div>
      )}
    </div>
  );
}
