"use client"
import { RiSettingsFill } from "react-icons/ri"; 
import { MdOutlineHelp } from "react-icons/md";
import { FaLeanpub } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";

import { useRouter } from "next/navigation";
import Container from "./Container";

const style = {
    "ul": "fixed bottom-0 w-full h-16 bg-white list-none pl-2 sm:hidden z-20 flex items-center shadow-2xl",
    "li": "flex flex-col items-center p-1 pr-0 cursor-pointer text-black"
}

export default function BottomBar() {
    const navigate = useRouter();
    return (
        <NewBottomBar />
        // <>
        //     <ul className={style.ul}>
        //         <Container className=" flex justify-between items-center gap-0.5" >
        //             <li className={style.li + " bg-sky-500 rounded-l-full grow size-full p-3 pb-0"} onClick={() => navigate.push('majors')}>
        //                 <FaLeanpub className="text-2xl text-gray-600"/>
        //                 التخصصات
        //             </li>
        //             <li className={style.li + " grow"} onClick={() => navigate.push('/')}>
        //                 <AiFillHome className="text-2xl text-gray-600" />
        //                 الرئيسية
        //             </li>
        //             <li className={style.li + " grow"} onClick={() => navigate.push('studentGuide')}>
        //                 <MdOutlineHelp className="text-2xl text-gray-600"/>
        //                 دليل الطالب
        //             </li>
        //         </Container>
        //     </ul>
        //     {/* this div is to show the content behind the bottom bar */}
        //     <div className="h-16"></div>
        // </>
    );
}


function NewBottomBar() {
    return (
        <div className="h-20 flex fixed bottom-0 z-10 bg-white w-full shadow-2xl justify-between items-center">
            <BottomBarItem className={"p-2 bg-sky-600 text-white rounded-tl-2xl h-full justify-center"} title={"التخصصات"} link={"majors"} >
                <RiSettingsFill className="text-2xl text-gray-100"/>
            </BottomBarItem>
            <BottomBarItem title={"التخصصات"} link={"majors"} >
                <FaLeanpub className="text-2xl text-gray-600"/>
            </BottomBarItem>
            <BottomBarItem title={"التخصصات"} link={"majors"} >
                <FaLeanpub className="text-2xl text-gray-600"/>
            </BottomBarItem>
        </div>
    );
}

function BottomBarItem({ title, link, children, className }) {
    return (
        <li className={style.li + " grow " + className} onClick={() => navigate.push(link)}>
            {children}
            {title}
        </li>
    );
}