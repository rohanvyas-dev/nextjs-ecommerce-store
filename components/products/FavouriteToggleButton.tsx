import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

interface FavouriteToggleButtonProps {
  productId: string;
  isFavourite?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

function FavouriteToggleButton({ 
  productId, 
  isFavourite = false, 
  disabled = false,
  type = "button"
}: FavouriteToggleButtonProps) {
  return (
    <Button 
      type={type}
      disabled={disabled}
      size='icon' 
      variant='outline' 
      className={cn(
        "p-2 cursor-pointer transition-all duration-300 backdrop-blur-sm bg-background/80 hover:bg-background border-2 relative",
        isFavourite 
          ? "text-red-500 border-red-200 hover:text-red-600 hover:border-red-300 hover:scale-110" 
          : "text-muted-foreground hover:text-red-500 hover:border-red-200 hover:scale-110",
        disabled && "opacity-50 cursor-not-allowed hover:scale-100"
      )}
    >
      {isFavourite ? (
        <FaHeart className="w-4 h-4 transition-all duration-300" />
      ) : (
        <FaRegHeart className="w-4 h-4 transition-all duration-300" />
      )}
    </Button>
  )
}

export default FavouriteToggleButton