import { Card, CardContent } from "@/components/ui/card";

export function StorySection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            이런 고민, 혹시 있으신가요?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card className="p-6 bg-card border-border">
            <CardContent className="space-y-4 p-0">
              <div className="text-4xl">😰</div>
              <h3 className="text-xl font-semibold text-card-foreground">코딩은 어렵고 시간이 너무 오래 걸려요</h3>
              <p className="text-muted-foreground">
                Python? 프로그래밍? 들어보기만 했지 어디서부터 시작해야 할지 막막하고,
                몇 달씩 공부해도 실제로 써먹을 수 있을지 의문스럽습니다.
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 bg-card border-border">
            <CardContent className="space-y-4 p-0">
              <div className="text-4xl">💸</div>
              <h3 className="text-xl font-semibold text-card-foreground">자동화 홈페이지 제작 비용이 너무 비싸요</h3>
              <p className="text-muted-foreground">
                업체에 맡기면 수백만원, 혼자 하려니 기술적인 벽이 높고,
                결국 수동으로 일일이 처리하느라 시간과 에너지가 소모됩니다.
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 bg-card border-border">
            <CardContent className="space-y-4 p-0">
              <div className="text-4xl">🔄</div>
              <h3 className="text-xl font-semibold text-card-foreground">마케팅 툴이 너무 분산되어 있어요</h3>
              <p className="text-muted-foreground">
                이메일, 카카오톡, 웹사이트, 결제 시스템... 각각 따로 관리하다 보니
                놓치는 고객도 많고 업무 효율성이 떨어집니다.
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 bg-card border-border">
            <CardContent className="space-y-4 p-0">
              <div className="text-4xl">📈</div>
              <h3 className="text-xl font-semibold text-card-foreground">매출로 연결되지 않는 기술 공부</h3>
              <p className="text-muted-foreground">
                온라인 강의, 책, 유튜브로 공부는 하는데 실제 비즈니스에 적용하기 어렵고,
                결국 배운 것들이 매출 향상으로 이어지지 않습니다.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
            하지만 이제는 <span className="text-purple">다릅니다!</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            AI 바이브코딩과 함께라면 단 하루 만에 자동화 시스템을 완성하고,
            바로 매출 향상을 경험할 수 있습니다.
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple/20 to-purple-light/20 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              왜 AI 바이브코딩인가요?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="text-4xl">🎯</div>
              <h4 className="font-semibold text-foreground">실전 중심 교육</h4>
              <p className="text-sm text-muted-foreground">
                이론보다는 바로 써먹을 수 있는 실무 중심의 커리큘럼
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="text-4xl">⚡</div>
              <h4 className="font-semibold text-foreground">빠른 결과</h4>
              <p className="text-sm text-muted-foreground">
                몇 달이 아닌 하루 만에 완성되는 자동화 시스템
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="text-4xl">💰</div>
              <h4 className="font-semibold text-foreground">매출 직결</h4>
              <p className="text-sm text-muted-foreground">
                학습 즉시 비즈니스에 적용 가능한 실용적 솔루션
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="text-4xl">🤖</div>
              <h4 className="font-semibold text-foreground">AI 활용</h4>
              <p className="text-sm text-muted-foreground">
                최신 AI 기술을 활용한 효율적인 개발 방법론
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="text-4xl">👨‍💼</div>
              <h4 className="font-semibold text-foreground">전문가 지도</h4>
              <p className="text-sm text-muted-foreground">
                10년+ 경력의 개발 전문가가 직접 가르치는 노하우
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="text-4xl">📚</div>
              <h4 className="font-semibold text-foreground">검증된 방법</h4>
              <p className="text-sm text-muted-foreground">
                도서 출간 및 500+ 성공사례로 검증된 교육 방법론
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}