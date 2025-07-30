"use client"
import { RiSettingsFill } from "react-icons/ri";
import { FaLeanpub } from "react-icons/fa";

import { useRouter } from "next/navigation";

const style = {
    "ul": "fixed bottom-0 w-full h-16 bg-white list-none pl-2 sm:hidden z-20 flex items-center shadow-2xl",
    "li": "flex flex-col items-center p-1 pr-0 cursor-pointer text-black"
}

export default function BottomBar() {
    return (
        <>
            <div className="h-20"></div>
            <div className="h-20 flex fixed bottom-0 z-10 bg-white w-full shadow-2xl justify-between items-center">
                <BottomBarItem className={"p-2 bg-sky-600 text-white rounded-tl-2xl h-full justify-center"} title={"التخصصات"} link={"majors"} >
                    <RiSettingsFill className="text-2xl text-gray-100" />
                </BottomBarItem>
                <BottomBarItem title={"التخصصات"} link={"majors"} >
                    <FaLeanpub className="text-2xl text-gray-600" />
                </BottomBarItem>
                <BottomBarItem title={"التخصصات"} link={"majors"} >
                    <FaLeanpub className="text-2xl text-gray-600" />
                </BottomBarItem>
            </div>
        </>
    );
}

function BottomBarItem({ title, link, children, className }) {
    const navigate = useRouter();
    return (
        <li className={style.li + " grow " + className} onClick={() => navigate.push(link)}>
            {children}
            {title}
        </li>
    );
}