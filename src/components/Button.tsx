import { ButtonHTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-full border font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:opacity-50 disabled:cursor-not-allowed",
    {
        variants: {
            variant: {
                primary:
                    "bg-lime-400 text-neutral-950 border-lime-400 hover:bg-lime-300 hover:border-lime-300",
                secondary:
                    "border-white/25 text-white bg-transparent hover:border-white hover:bg-white/5",
            },
            size: {
                sm: "h-10 px-5 text-sm",
                md: "h-12 px-6 text-sm md:text-base",
            },
        },
        defaultVariants: {
            size: "md",
        },
    }
);

export default function Button(
    props: {
        variant: "primary" | "secondary";
        size?: "sm" | "md";
    } & ButtonHTMLAttributes<HTMLButtonElement>
) {
    const { variant, className, size, type = "button", ...otherProps } = props;
    return (
        <button
            type={type}
            className={twMerge(buttonVariants({ variant, size }), className)}
            {...otherProps}
        />
    );
}
