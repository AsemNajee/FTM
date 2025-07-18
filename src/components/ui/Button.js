"use client"

import { useRouter } from "next/navigation";
import { Children } from "react";

export default function Button({ pathToGo, text, children, className }) {
    const navigate = useRouter();
    return (
        <div className={"py-1.5 px-3 cursor-pointer bg-blue-300 text-blue-600 font-bold hover:bg-blue-200 transition rounded-2xl flex flex-nowrap items-center gap-1 min-w-fit" + className} onClick={() => navigate.push(pathToGo)}>
            {text}{children}
        </div>
    );
}