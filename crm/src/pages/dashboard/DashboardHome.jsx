import { ErrorState } from '@/components/common/ErrorState'
import { StatsGrid } from '@/components/common/StatsGrid'
import { OverviewSkeleton } from '@/components/dashboard/overview/OverviewSkeleton'
import { QueueOverview } from '@/components/dashboard/overview/QueueOverview'
import { RecentTokens } from '@/components/dashboard/overview/RecentTokens'
import { WelcomeSection } from '@/components/dashboard/overview/WelcomeSection'
import useBusinessDetails from '@/hooks/useBusinessDetails'
import {
  useGetDashboardStatsQuery,
  useGetRecentTokensQuery
} from '@/redux/api/DashboardApi'
import { getTodayLabel } from '@/utils/helpers'

const DashboardHome = () => {
  // get dashboard stats and current queue data
  const {
    data: dashboardData,
    isLoading: isDashboardLoading,
    isError: isDashboardError,
    refetch: refetchDashboard
  } = useGetDashboardStatsQuery(undefined, {
    refetchOnMountOrArgChange: true
  })
  const overview = dashboardData?.data?.overview
  const queueData = dashboardData?.data?.queue
  // recent tokens
  const {
    data: recentTokensData,
    isLoading: isRecentTokensLoading,
    isError: isRecentTokensError,
    refetch: refetchRecentTokens
  } = useGetRecentTokensQuery(undefined, {
    refetchOnMountOrArgChange: true
  })
  const recentTokens = recentTokensData?.data?.tokens ?? []
  // business details 
  const {businessName,isBusinessLoading} = useBusinessDetails();
  const todayLabel = getTodayLabel()

  const stats = [
    { key: 'total', label: 'Total tokens', value: overview?.total ?? 0 },
    { key: 'waiting', label: 'Waiting', value: overview?.waiting ?? 0 },
    { key: 'serving', label: 'Serving', value: overview?.serving ?? 0 },
    { key: 'completed', label: 'Completed', value: overview?.completed ?? 0 },
  ]
  const queue = {
    status: queueData?.status,
    currentToken: queueData?.currentTokenNumber,
    waiting: overview?.waiting,
    issued: queueData?.issuedTokens,
    remaining: queueData?.remainingTokens,
    capacity: queueData?.totalTokens
  }
  return (
    <div className='mx-auto w-full max-w-[1120px] space-y-6 font-sans text-content'>
      <WelcomeSection businessName={isBusinessLoading ? '' : businessName || 'Welcome'} todayLabel={todayLabel} />
      {isDashboardLoading ? (
        <OverviewSkeleton />
      ) : isDashboardError ? (
        <ErrorState
          title='Couldn’t load dashboard'
          description='Queue statistics are temporarily unavailable.'
          onRetry={refetchDashboard}
        />
      ) : (
        <>
          <StatsGrid items={stats} />
          <QueueOverview queue={queue} />
        </>
      )}
      <RecentTokens
        tokens={recentTokens}
        isLoading={isRecentTokensLoading}
        isError={isRecentTokensError}
        onRetry={refetchRecentTokens}
      />
    </div>
  )
}

export default DashboardHome
