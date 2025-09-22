import { Card, CardContent } from "@/components/ui/card";

export function SocialProof() {
  const testimonials = [
    {
      name: "김영수",
      role: "1인 창업자",
      content: "코딩 완전 초보였는데 하루 만에 고객 관리 시스템을 만들었어요! 이제 매달 자동으로 고객들에게 안내 메시지가 발송됩니다.",
      result: "월 매출 30% 증가",
      avatar: "👨‍💼"
    },
    {
      name: "박지은",
      role: "온라인 쇼핑몰 운영",
      content: "주문 처리가 너무 번거로웠는데, AI 바이브코딩으로 자동화 시스템을 구축하니 시간이 80% 절약됐어요!",
      result: "업무시간 80% 단축",
      avatar: "👩‍💻"
    },
    {
      name: "이성민",
      role: "컨설팅 업체 대표",
      content: "클라이언트 보고서 작성이 자동화되면서 더 많은 고객을 관리할 수 있게 되었습니다. 진짜 게임체인저예요!",
      result: "고객 수 2배 증가",
      avatar: "👨‍🏫"
    },
    {
      name: "정미래",
      role: "디지털 마케터",
      content: "SNS 콘텐츠 업로드부터 고객 응답까지 모든 게 자동화됐어요. 이제 전략 수립에만 집중할 수 있습니다.",
      result: "생산성 3배 향상",
      avatar: "👩‍🎨"
    },
    {
      name: "최도전",
      role: "부동산 중개업",
      content: "매물 정보 업데이트와 고객 매칭이 자동화되니 성사율이 눈에 띄게 올랐어요. 추천합니다!",
      result: "성사율 50% 증가",
      avatar: "🏠"
    },
    {
      name: "한솔비",
      role: "온라인 강사",
      content: "수강생 관리부터 과제 피드백까지 자동화하니 더 많은 수업을 진행할 수 있게 됐어요!",
      result: "수업료 수입 2배",
      avatar: "👩‍🏫"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-background to-purple/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            실제 수강생들의 <span className="text-purple">성공 스토리</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            AI 바이브코딩으로 비즈니스를 혁신한 실제 사례들을 확인해보세요
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="bg-gradient-to-r from-purple/20 to-purple-light/20 rounded-lg p-3">
                  <p className="text-sm font-semibold text-purple text-center">
                    📈 {testimonial.result}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple/20 to-purple-light/20 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            센터장 소개
          </h3>
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <div className="text-6xl mb-4">👨‍💻</div>
              <h4 className="text-xl font-semibold text-foreground mb-2">AI 바이브코딩 센터장</h4>
              <p className="text-muted-foreground">10년+ 개발 경력 &bull; 베스트셀러 저자 &bull; 500+ 성공 사례</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-purple">📚</div>
                <h5 className="font-semibold text-foreground">베스트셀러 저자</h5>
                <p className="text-sm text-muted-foreground">
                  &ldquo;AI 시대의 자동화 비즈니스&rdquo; 외 3권 출간
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-purple">🏆</div>
                <h5 className="font-semibold text-foreground">업계 전문가</h5>
                <p className="text-sm text-muted-foreground">
                  대기업 자동화 컨설팅 10년+ 경력
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-purple">👥</div>
                <h5 className="font-semibold text-foreground">검증된 강사</h5>
                <p className="text-sm text-muted-foreground">
                  500+ 성공 사례, 만족도 98%
                </p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              &ldquo;저는 지난 10년간 수많은 기업의 자동화 시스템을 구축해왔습니다.
              이제 그 노하우를 1인 창업자와 소상공인 여러분께 전해드리고 싶습니다.
              복잡한 이론이 아닌, 바로 써먹을 수 있는 실전 기술로 여러분의 비즈니스를 혁신해보세요.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}