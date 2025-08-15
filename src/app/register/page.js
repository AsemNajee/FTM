"use client"
import { MdGppGood } from "react-icons/md";
import Section from "@/components/layouts/Section";
import Contact from "@/components/pages/Register/Contact";

export default function Register() {
    return (
        <div>
            <div className={"bg-sky-200 min-h-60 h-full flex flex-col gap-2 items-center p-1.5 justify-center hero register"} >
                <h1 className="text-center text-xl font-bold text-white rounded-xl z-10">معهد تقنيات المستقبل الحديث للعلوم الطبية والادارية</h1>
            </div>
            <Contact />
            <QualityValues />
        </div>
    );
}

export function QualityValues() {
    return (
        <Section title={"القيم الجوهرية"}>
            <div className="flex flex-wrap">
                <QualityValue />
                <QualityValue />
                <QualityValue />
                <QualityValue />
            </div>
        </Section>
    );
}

function QualityValue() {
    return (
        <div className="flex flex-col items-center p-2 rounded-xl m-4 bg-white w-80 grow">
            <div className="flex gap-2 items-center w-full">
                <MdGppGood className="text-3xl text-green-500 bg-gray-100 w-12 h-12 p-2 rounded-xl" />
                <h2 className="text-xl font-bold grow">عنوان القيمة الجوهرية</h2>
            </div>
            <p className="m-2">محتوى سمة الجودة بضع كلمات مهمة مختصرة لا تزيد عن سطر قصير</p>
        </div>
    );
}