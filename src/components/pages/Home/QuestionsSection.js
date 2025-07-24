"use client"
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { useState } from "react";
import { BsFillArrowUpLeftCircleFill } from "react-icons/bs";

const data = {
    "questions": []
};

export default function Questions() {
    return (
        <div className="flex flex-col gap-1 overflow-auto items-center w-full p-4 pt-6 sm:max-w-3/4">
            <QuestionCard question={"هل الشهادة مقبولة في الجامعات"} answer={"بالتاكيد يا عزيزي"} />
            <QuestionCard question={"هل الشهادة مقبولة في الجامعات"} answer={"بالتاكيد يا عزيزي"} />
            <QuestionCard question={"هل الشهادة مقبولة في الجامعات"} answer={"بالتاكيد يا عزيزي"} />
            <QuestionCard question={"هل الشهادة مقبولة في الجامعات"} answer={"بالتاكيد يا عزيزي"} />
            <div className={"py-1.5 px-3 cursor-pointer bg-sky-100 text-gray-600 font-bold hover:bg-sky-200 transition rounded-2xl flex flex-nowrap items-center gap-1 min-w-fit my-2"}>
                المزيد من الاسئلة <BsFillArrowUpLeftCircleFill className="mr-2" />
            </div>
        </div>
    );
}

function QuestionCard({ question, answer }) {
    const [open, setOpen] = useState(false);
    return (
        <div onClick={() => setOpen(!open)} className="relative overflow-hidden flex flex-col items-center gap-1 bg-white px-2 py-4 rounded-2xl w-full shrink-0">
            <h3 className="font-bold">{question}</h3>
            {open && <p>{answer}</p>}
            <div className="absolute left-0 bottom-0 p-1.5 bg-green-50 hover:shadow-2xl">
                {open ? <MdKeyboardDoubleArrowUp /> : <MdKeyboardDoubleArrowDown />}
            </div>
        </div>
    );
}