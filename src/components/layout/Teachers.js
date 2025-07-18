"use client"
import { BsFillArrowUpLeftCircleFill } from "react-icons/bs"; 
import { SlUserFemale } from "react-icons/sl";
import { FaUserTie } from "react-icons/fa";
import Button from "../ui/Button";

const data = {
    "teachers": []
};

export default function Teachers() {
    return (
        <div className="flex gap-1 overflow-auto items-center w-full">
            <TeacherCard name={"فهد"} role={"دكتور قسم المختبرات"} />
            <TeacherCard name={"فهد"} role={"دكتور قسم المختبرات"} />
            <TeacherCard name={"فهد"} role={"دكتور قسم المختبرات"} />
            <TeacherCard female={true} name={"مها"} role={"دكتور قسم المختبرات"} />
            <div className="m-4">
                <Button className={"mx-3 bg-blue-100"} text={"الكل"} pathToGo={"teachers"} ><BsFillArrowUpLeftCircleFill className="mr-2" /></Button>
            </div>
        </div>
    );
}

function TeacherCard({ name, role, degree = "دكتور", female = false }) {
    return (
        <div className="flex flex-col items-center gap-1 bg-white px-2 py-4 rounded-2xl w-56 shrink-0">
            {female ? <SlUserFemale  className="min-w-20 h-20 p-3 bg-blue-50 rounded-full text-blue-950" /> : <FaUserTie className="min-w-20 h-20 p-3 bg-blue-50 rounded-full text-blue-950" />}
            <div className="flex flex-col items-center p-2 gap-1">
                <h3 className="text-2xl font-bold">{name}</h3>
                <span className="text-gray-500">{role}</span>
                <span className="text-gray-500 bg-blue-50 w-full text-center py-0.5 rounded-2xl">{degree}</span>
            </div>
        </div>
    );
}