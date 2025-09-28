'use client';

interface LoadingSkeletonProps {
  className?: string;
  height?: string;
  width?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  className = '',
  height = 'h-4',
  width = 'w-full'
}) => {
  return (
    <div
      className={`${height} ${width} bg-gray-200 rounded animate-pulse ${className}`}
    />
  );
};

export const SubjectPageSkeleton = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8">
      <div className="mb-6">
        <LoadingSkeleton height="h-8" width="w-24" />
      </div>

      <LoadingSkeleton height="h-8" width="w-64" className="mb-2" />
      <LoadingSkeleton height="h-4" width="w-96" className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <LoadingSkeleton height="h-6" width="w-20" className="mb-4" />
          <div className="space-y-3">
            {[1, 2, 3, 4].map(index => (
              <div key={index} className="p-4 rounded-lg bg-gray-100">
                <LoadingSkeleton height="h-5" width="w-32" className="mb-2" />
                <LoadingSkeleton height="h-3" width="w-24" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <LoadingSkeleton height="h-7" width="w-48" className="mb-4" />
          <LoadingSkeleton height="h-64" className="mb-6 rounded-lg" />
          <div className="space-y-4">
            <LoadingSkeleton height="h-5" width="w-32" />
            <LoadingSkeleton height="h-4" className="mb-2" />
            <LoadingSkeleton height="h-4" width="w-5/6" className="mb-2" />
            <LoadingSkeleton height="h-4" width="w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const HomePageSkeleton = () => {
  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8">
        <div className="text-center mb-10">
          <LoadingSkeleton height="h-10" width="w-96" className="mx-auto mb-4" />
          <LoadingSkeleton height="h-6" width="w-80" className="mx-auto" />
        </div>

        <div className="mb-8 max-w-md mx-auto">
          <LoadingSkeleton height="h-12" className="rounded-lg" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(index => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
              <LoadingSkeleton height="h-48" className="rounded-none" />
              <div className="p-6">
                <LoadingSkeleton height="h-6" width="w-32" className="mb-2" />
                <LoadingSkeleton height="h-4" className="mb-4" />
                <LoadingSkeleton height="h-4" width="w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoadingSkeleton height="h-8" width="w-48" className="mx-auto mb-4" />
          <LoadingSkeleton height="h-4" width="w-64" className="mx-auto" />
        </div>
      </div>
    </>
  );
};

export default LoadingSkeleton;