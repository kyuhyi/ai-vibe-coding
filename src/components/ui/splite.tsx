'use client'

import { Suspense, lazy, useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

// Client-side only hook
function useIsClient() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  return isClient;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const isClient = useIsClient();
  const [hasError, setHasError] = useState(false);

  // Don't render on server
  if (!isClient) {
    return (
      <div className={cn("w-full h-full flex items-center justify-center bg-gradient-to-br from-purple/20 to-purple-light/10 rounded-lg", className)}>
        <div className="animate-pulse">
          <div className="text-6xl">🚀</div>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className={cn("w-full h-full flex items-center justify-center bg-gradient-to-br from-purple/20 to-purple-light/10 rounded-lg", className)}>
        <div className="text-center text-neutral-400">
          <div className="text-6xl mb-4">✨</div>
          <p className="text-sm">3D 경험이 곧 시작됩니다!</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className={cn("w-full h-full flex items-center justify-center bg-gradient-to-br from-purple/20 to-purple-light/10 rounded-lg", className)}>
          <span className="loader">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple"></div>
          </span>
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
        onError={() => setHasError(true)}
      />
    </Suspense>
  )
}