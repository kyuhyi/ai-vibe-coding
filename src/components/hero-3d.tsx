'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function Hero3D() {
  const scrollToForm = () => {
    const formElement = document.getElementById('signup-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen relative">
      {/* Header Navigation */}
      <header className="absolute top-0 left-0 right-0 z-20 px-4 py-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Image
              src="/ai-vibe-coding-og.png"
              alt="BSD Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/hero-demo">
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
              >
                ⚡ Hero Demo
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Hero Content */}
      <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <Card className="w-full max-w-7xl h-[600px] bg-black/[0.96] relative overflow-hidden">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
          size={400}
        />

        <div className="flex h-full">
          {/* Left content */}
          <div className="flex-1 p-6 md:p-8 relative z-10 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 leading-tight">
              단 하루 만에<br />
              나만의
              <br />
              <span className="bg-gradient-to-r from-purple-light to-purple bg-clip-text text-transparent">
                파이썬 프로그램<br />
                완성
              </span>
            </h1>
            <p className="mt-4 md:mt-6 text-neutral-300 max-w-md text-base md:text-lg leading-relaxed">
              코딩 초보자도 AI와 함께라면 가능합니다.<br />
              실제 매출 연결까지, 완벽한 자동화 시스템을 만들어보세요.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start">
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-gradient-to-r from-purple to-purple-light hover:from-purple-dark hover:to-purple text-white shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={scrollToForm}
              >
                🚀 무료 비밀특강 신청하기
              </Button>
              <div className="text-sm text-neutral-400 space-y-1">
                <p>✅ 완전 무료 • ✅ 1시간 완성 • ✅ 실습 포함</p>
              </div>
            </div>

            <div className="mt-6 md:mt-8 grid grid-cols-3 gap-3 md:gap-6 text-center">
              <div className="space-y-1">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-light">500+</div>
                <div className="text-xs md:text-sm text-neutral-400 leading-tight">성공 사례</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-light">1시간</div>
                <div className="text-xs md:text-sm text-neutral-400 leading-tight">완성 시간</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-light">무료</div>
                <div className="text-xs md:text-sm text-neutral-400 leading-tight">특강 비용</div>
              </div>
            </div>
          </div>

          {/* Right content - 3D Scene */}
          <div className="flex-1 relative hidden md:block">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
      </div>
    </section>
  )
}