import { twMerge } from "tailwind-merge";

export default function FeatureCard(props: {
    title: string;
    description: string;
    children?: React.ReactNode;
    className?: string;
}) {
    const { title, description, children, className } = props;
    return (
        <div
            className={twMerge(
                "bg-neutral-900 border border-white/10 p-6 rounded-3xl flex flex-col justify-between",
                className
            )}
        >
            <div className="aspect-video w-full overflow-hidden rounded-2xl">
                {children}
            </div>
            <div className="mt-6">
                <h3 className="font-display text-2xl md:text-3xl font-medium text-white">
                    {title}
                </h3>
                <p className="text-neutral-400 mt-2 text-sm md:text-base leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
}
