import React from 'react'

const Shimmer = ({ className = '' }) => (
  <div className={`animate-pulse rounded-md bg-[#E7EBE8] ${className}`} />
)

export const QueueHistorySkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Header and date picker */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Shimmer className="h-7 w-40" />
          <Shimmer className="h-4 w-60" />
        </div>
        <Shimmer className="h-10 w-44" />
      </div>

      {/* Historical queue details */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D3D9D5] bg-white p-5">
        <div className="space-y-3">
          <Shimmer className="h-5 w-36" />
          <Shimmer className="h-4 w-48" />
        </div>
        <Shimmer className="h-7 w-24 rounded-full" />
      </div>

      {/* Historical stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-lg border border-[#D3D9D5] bg-white p-5"
          >
            <Shimmer className="h-4 w-24" />
            <Shimmer className="h-8 w-16" />
          </div>
        ))}
      </div>

      {/* Historical tokens */}
      <div className="overflow-hidden rounded-lg border border-[#D3D9D5] bg-white">
        <div className="flex items-center justify-between border-b border-[#E4E8E5] p-5">
          <Shimmer className="h-5 w-32" />
          <Shimmer className="h-9 w-28" />
        </div>

        <div className="space-y-5 p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="grid grid-cols-4 items-center gap-4">
              <Shimmer className="h-4 w-16" />
              <Shimmer className="h-4 w-28" />
              <Shimmer className="h-6 w-20 rounded-full" />
              <Shimmer className="ml-auto h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QueueHistorySkeleton
