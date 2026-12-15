import { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export default function Tag(props: HTMLAttributes<HTMLDivElement>) {
    const { children, className, ...otherProps } = props;
    return (
        <div
            className={twMerge(
                "inline-flex items-center gap-2 text-lime-400 text-sm font-medium tracking-wide",
                className
            )}
            {...otherProps}
        >
            <span aria-hidden="true">&#10038;</span>
            <span>{children}</span>
        </div>
    );
}
