"use client"

import { useRouter } from "next/navigation";

export default function Button({ pathToGo, text, children, className }) {
    const navigate = useRouter();
    return (
        <div className={"py-1.5 px-3 cursor-pointer bg-white text-sky-600 font-bold hover:bg-sky-200 transition rounded-2xl flex flex-nowrap items-center gap-1 min-w-fit " + className} onClick={() => navigate.push(pathToGo)}>
            <span>{text}</span>{children}
        </div>
    );
}