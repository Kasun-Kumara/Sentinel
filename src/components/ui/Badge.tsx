import type {
  HTMLAttributes,
} from "react";

type BadgeVariant =
    | "neutral"
    | "success"
    | "warning"
    | "danger"
    | "info";

type BadgeProps =
    HTMLAttributes<HTMLSpanElement> & {
      variant?: BadgeVariant;
    };

function Badge({
    children,      
    variant = "neutral",
    className = "",
    ...props
}: BadgeProps) {
    
    return (
        <span
            className={`ui-badge ui-badge--${variant} ${className}`}
            {...props}
        >
            {children}
        </span>); 
        }
        
export default Badge;