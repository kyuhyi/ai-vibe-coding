"use client";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToForm = () => {
    const formElement = document.getElementById('signup-form');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-background to-purple/10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            단 하루 만에 나만의
            <br />
            <span className="bg-gradient-to-r from-purple-light to-purple bg-clip-text text-transparent">
              파이썬 프로그램 완성
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            코딩 초보자도 AI와 함께라면 가능합니다.
            <br />
            실제 매출 연결까지, 완벽한 자동화 시스템을 만들어보세요.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={scrollToForm}
          >
            🚀 무료 비밀특강 신청하기
          </Button>
          <p className="text-sm text-muted-foreground">
            ✅ 완전 무료 • ✅ 1시간 완성 • ✅ 실습 포함
          </p>
        </div>

        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-4">
            <div className="text-3xl font-bold text-purple">500+</div>
            <div className="text-sm text-muted-foreground">성공 사례</div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-bold text-purple">1시간</div>
            <div className="text-sm text-muted-foreground">완성 시간</div>
          </div>
          <div className="p-4">
            <div className="text-3xl font-bold text-purple">무료</div>
            <div className="text-sm text-muted-foreground">특강 비용</div>
          </div>
        </div>
      </div>
    </section>
  );
}