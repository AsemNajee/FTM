"use client"
import Button from "@/components/ui/Button";
import Image from "next/image";

export default function Hero() {
    return (
        <div className={"bg-sky-200 min-h-60 h-80 flex flex-col gap-2 items-center mt-10 p-1.5 justify-center hero"} >
            <div className="mb-5 z-10">
                <Image />
                <span className="font-bold text-3xl text-sky-200">FTM</span>
            </div>
            <h1 style={{ backgroundColor: "" }} className="text-center text-xl font-bold text-white rounded-xl z-10">معهد تقنيات المستقبل الحديث للعلوم الطبية والادارية</h1>
            <Button text={"سجل الان"} className={"w-28 translate-y-6 flex justify-center z-10"}/>
        </div>
    );
}