import Loader from '@/components/Loader/Loader';

export default function Loading() {
  return (
    <Loader
      variant="page"
      title="Loading car..."
      description="Please wait while we fetch the car details"
    />
  );
}
