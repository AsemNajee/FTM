"use client"
export default function Button({ pathToGo, text, children, className }) {
    return (
        <a
            className={"py-1.5 px-3 cursor-pointer bg-white text-sky-600 font-bold hover:bg-sky-200 transition rounded-2xl flex flex-nowrap items-center justify-center gap-1 min-w-fit " + className}
            href={pathToGo}
        >
            {
                text && <span>{text}</span>
            }
            {children}
        </a>
    );
}