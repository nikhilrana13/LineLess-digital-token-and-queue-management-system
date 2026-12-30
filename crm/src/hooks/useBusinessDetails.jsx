import { useGetBusinessDetailsQuery } from '@/redux/api/BusinessApi';

const useBusinessDetails = () => {
  const {data,isLoading,isError,refetch} = useGetBusinessDetailsQuery(undefined,{
    refetchOnMountOrArgChange:true
  });
  const business = data?.data?.business;

  return {
    business,
    businessName: business?.businessName,
    isBusinessLoading: isLoading,
    isBusinessError: isError,
    refetchBusiness: refetch,
  };
};

export default useBusinessDetails;