"use client";

import { useTransition } from 'react';
import { FaSpinner } from 'react-icons/fa';
import FavouriteToggleButton from './FavouriteToggleButton';
import { toast } from 'sonner';

function FavouriteToggleForm({ 
  productId, 
  isFavourite 
}: { 
  productId: string; 
  isFavourite: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = async () => {
    startTransition(async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (isFavourite) {
          toast.success("Removed from favourites");
        } else {
          toast.success("Added to favourites");
        }
      } catch (error) {
        toast.error("Failed to update favourites");
      }
    });
  };

  return (
    <form action={handleToggle} className="relative">
      <FavouriteToggleButton 
        productId={productId} 
        isFavourite={isFavourite}
        disabled={isPending}
        type="submit"
      />
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-md">
          <FaSpinner className="w-3 h-3 animate-spin" />
        </div>
      )}
    </form>
  );
}

export default FavouriteToggleForm;