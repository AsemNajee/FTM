"use client"
import { AiFillMessage } from "react-icons/ai";
export default function TextSection({ content }) {
    return (
        <div className="w-full h-5/6 p-4 pt-6 sm:rounded-2l my-7 relative">
            {/* <AiFillMessage className="text-sky-300 text-2xl mb-2 inline-block not-sm:b-amber-100 p-2 -translate-y-1/2 left-1/2 -translate-1/2 top-1/2 rounded-full absolute opacity-15 w-full h-full" /> */}
            <p className="text-center py-4">{content}</p>
        </div>
    );
}