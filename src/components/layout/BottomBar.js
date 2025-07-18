"use client"
import { MdOutlineHelp } from "react-icons/md"; 
import { FaLeanpub } from "react-icons/fa"; 
import { AiFillHome } from "react-icons/ai"; 

import { useRouter } from "next/navigation";
import Container from "./Container";

const style = {
    "ul": "fixed bottom-0 w-full h-16 bg-white list-none px-2 sm:hidden z-20 flex items-center shadow-2xl",
    "li": "flex flex-col items-center p-1 cursor-pointer text-black"
}

export default function BottomBar() {
    const navigate = useRouter();
    return (
        <>
            <ul className={style.ul}>
                <Container className=" flex justify-evenly items-center gap-0.5" >
                    <li className={style.li} onClick={() => navigate.push('/')}>
                        <AiFillHome />
                        الرئيسية
                    </li>
                    <li className={style.li} onClick={() => navigate.push('majors')}>
                        <FaLeanpub />
                        التخصصات
                    </li>
                    <li className={style.li} onClick={() => navigate.push('studentGuide')}>
                        <MdOutlineHelp />
                        دليل الطالب
                    </li>
                </Container>
            </ul>
            {/* this div is to show the content behind the bottom bar */}
            <div className="h-16"></div>
        </>
    );
}