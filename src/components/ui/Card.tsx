import type {
  HTMLAttributes,
} from "react";

type CardPadding =
  | "none"
  | "sm"
  | "md"
  | "lg";

type CardProps =
  HTMLAttributes<HTMLDivElement> & {
    padding?: CardPadding;
  };

function Card({
  children,
  padding = "md",
  className = "",
  ...props
}: CardProps) { 

    return (
        <div
            className={`ui-card ui-card--${padding} ${className}`}
            {...props}
        >
            {children}
        </div>);}
    
export default Card;