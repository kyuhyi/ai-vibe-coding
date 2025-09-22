import { Hero3D } from "@/components/hero-3d";
import { StorySection } from "@/components/story-section";
import { SignupForm } from "@/components/signup-form";
import { SocialProof } from "@/components/social-proof";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Hero3D />
      <StorySection />
      <SocialProof />
      <SignupForm />

      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 AI 바이브코딩. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
