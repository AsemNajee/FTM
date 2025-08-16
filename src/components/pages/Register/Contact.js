"use client"

import Section from "@/components/layouts/Section";
import { FiCopy } from "react-icons/fi";


export default function Contact({id}) {
    return (
        <Section id={id} title={"ارقام التواصل"}>
            <div className="flex flex-wrap items-center justify-center">
                <ContactItem platform={"تواصل"} number={"+967 777 723 785"} />
                <ContactItem platform={"تواصل"} number={"+967 711 188 297"} />
            </div>
        </Section>
    );
}
function ContactItem({ platform, number }) {
    return (
        <div className="flex flex-wrap items-center py-1 px-3 text-xl rounded-xl bg-white m-2">
            <span className="font-bold">{platform} :</span>
            <span dir="ltr" className="px-2 text-sky-600 font-bold grow text-center"> {number}</span>
            <div className="flex gap-2 items-center text-2xl text-gray-700">
                <FiCopy onClick={() => {
                    navigator.clipboard.writeText(number).then(() => alert("تم نسخ الرقم الى الحافظة ."))
                }} className="h-12 w-12 p-3 m-2 rounded-xl bg-gray-100" />
            </div>
        </div>
    );
}
