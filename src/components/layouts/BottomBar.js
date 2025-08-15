"use client"
import { useRouter } from "next/navigation";

const style = {
    "li": "flex flex-col items-center p-1 pr-0 cursor-pointer text-black"
}

export default function BottomBar() {
    return (
        <>
            {/* <div className="h-20"></div> */}
            <div className="h-14 flex fixed top-0 z-10 bg-white w-full shadow justify-between items-center">
                <BottomBarItem className={"p-2 bg-sky-600 text-white rounded-bl-2xl h-full justify-center"} title={"التخصصات"} link={"#majors"} />
                <BottomBarItem title={"اهدافنا"} link={"#goals"} />
                <BottomBarItem title={"كادرنا"} link={"#teachers"} />
            </div>
        </>
    );
}

function BottomBarItem({ title, link, className }) {
    return (
        <a
            className={style.li + " grow " + className}
            href={link}
        >
            {title}
        </a>
    );
}