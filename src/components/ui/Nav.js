"use client"

import { useRouter } from "next/navigation";

export default function Nav() {
    const navigate = useRouter();
    return (
        <>
            {/* hidden div to make the screen good in phones and tablets */}
            <div className="grow sm:hidden" ></div>
            <ul className="grow list-none flex justify-between gap-0.5 px-2 max-sm:hidden">
                <li className="cursor-pointer text-black" onClick={() => navigate.push('/')}>
                    الرئيسية
                </li>
                <li className="cursor-pointer text-black" onClick={() => navigate.push('majors')}>
                    التخصصات
                </li>
                <li className="cursor-pointer text-black" onClick={() => navigate.push('studentGuide')}>
                    دليل الطالب
                </li>
            </ul>
        </>
    );
}