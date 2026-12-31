
import React from 'react'

const Shimmer = ({ className = '' }) => (
  <div className={`animate-pulse rounded-md bg-[#E7EBE8] ${className}`} />
)

export const TodaysQueueSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Queue controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Shimmer className="h-7 w-44" />
          <Shimmer className="h-4 w-64" />
        </div>
        <Shimmer className="h-8 w-24 rounded-full" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D3D9D5] bg-white p-5">
        <div className="space-y-2">
          <Shimmer className="h-5 w-36" />
          <Shimmer className="h-4 w-52" />
        </div>
        <div className="flex gap-3">
          <Shimmer className="h-10 w-24" />
          <Shimmer className="h-10 w-24" />
        </div>
      </div>

      {/* Current serving */}
      <div className="grid gap-5 rounded-lg border border-[#D3D9D5] bg-white p-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-3">
          <Shimmer className="h-4 w-32" />
          <Shimmer className="h-12 w-36" />
          <Shimmer className="h-4 w-44" />
        </div>
        <Shimmer className="h-11 w-full md:w-40" />
      </div>

      {/* Queue stats */}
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

      {/* Token table */}
      <div className="overflow-hidden rounded-lg border border-[#D3D9D5] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E8E5] p-5">
          <Shimmer className="h-5 w-32" />
          <Shimmer className="h-9 w-36" />
        </div>

        <div className="flex gap-5 border-b border-[#E4E8E5] px-5 py-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Shimmer key={index} className="h-4 w-16" />
          ))}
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

export default TodaysQueueSkeleton
