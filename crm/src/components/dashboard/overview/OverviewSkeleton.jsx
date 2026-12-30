import { StatsGrid } from '../../common/StatsGrid';

const Block = ({ className }) => <div className={`animate-pulse rounded-lg bg-hover motion-reduce:animate-none ${className}`} />;

export const OverviewSkeleton = () => (
  <div className="space-y-6" role="status" aria-label="Loading dashboard">
    <StatsGrid isLoading />
    <Block className="h-56" />
  </div>
);
