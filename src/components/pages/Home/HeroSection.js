"use client"
import Button from "@/components/ui/Button";

export default function Hero() {
    return (
        <div className={"bg-sky-200 min-h-60 h-80 flex flex-col gap-2 items-center p-1.5 justify-center hero"} >
            <div className="mb-5 z-10">
                <span className="font-bold text-3xl text-sky-200">FTM</span>
            </div>
            <h1 className="text-center text-xl font-bold text-white rounded-xl z-10">معهد تقنيات المستقبل الحديث للعلوم الطبية والادارية</h1>
            <a href={"#contact"} className={"py-1.5 px-3 cursor-pointer bg-white text-sky-600 font-bold hover:bg-sky-200 transition rounded-2xl flex flex-nowrap items-center justify-center gap-1 min-w-fit w-28 translate-y-6 flex justify-center z-10"}>{"سجل الان"}</a>
        </div>
    );
}