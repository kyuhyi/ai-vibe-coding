"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Google Apps Script 웹 앱 URL
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwo6SUDiX7OU8HwphLMD9myJnEAmpuzMerRM-_BTQLjqEe5B8uu5iS7Ftcs2dFlR253/exec';

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          source: 'AI바이브코딩 특강신청'
        }),
      });

      // no-cors 모드에서는 response를 읽을 수 없으므로 성공으로 가정
      setIsSubmitted(true);

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail("");
      }, 5000);

    } catch (error) {
      console.error('Submit error:', error);
      alert('네트워크 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKakaoSignup = () => {
    window.open("https://pf.kakao.com/_example", "_blank");
  };

  if (isSubmitted) {
    return (
      <section id="signup-form" className="py-20 px-4 bg-gradient-to-br from-purple/10 to-background">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
                신청이 완료되었습니다!
              </h3>
              <p className="text-muted-foreground">
                곧 이메일로 특강 참여 안내를 보내드리겠습니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="signup-form" className="py-20 px-4 bg-gradient-to-br from-purple/10 to-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🚀 무료 비밀특강 신청
          </h2>
          <p className="text-xl text-muted-foreground">
            단 하루 만에 나만의 파이썬 자동화 시스템을 완성해보세요!
          </p>
        </div>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-center text-card-foreground">
              특강 신청하고 즉시 혜택 받기
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-purple/20 to-purple-light/20 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">🎁 신청 즉시 받는 혜택</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✅ AI 바이브코딩 가이드북 (PDF)</li>
                <li>✅ 파이썬 자동화 체크리스트</li>
                <li>✅ 실전 코드 템플릿 5종</li>
                <li>✅ 1:1 질문답변 기회</li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? "신청 중..." : "🚀 무료 특강 신청하기"}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">또는</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleKakaoSignup}
              className="w-full h-12 text-lg bg-yellow-400 hover:bg-yellow-500 text-black border-yellow-400"
            >
              💬 카카오톡으로 신청하기
            </Button>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                ⏰ <span className="font-semibold">한정 모집</span> • 선착순 100명만!
              </p>
              <p className="text-xs text-muted-foreground">
                개인정보는 특강 안내 목적으로만 사용되며, 언제든 구독 취소 가능합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}