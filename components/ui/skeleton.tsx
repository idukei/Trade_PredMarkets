import { cn } from '@/lib/utils/cn';

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-secondary/50', className)}
      {...props}
    />
  );
};