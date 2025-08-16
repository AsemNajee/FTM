"use client"
import { SlUserFemale } from "react-icons/sl";
import { FaUserTie } from "react-icons/fa";

const data = {
    "teachers": [
        {
            'name': 'د/ فهد عبدالجليل',
            'role': 'ماجستير طب اطفال'
        },
        {
            'name': 'د/ حمود علي',
            'role': ''
        },
        {
            'name': 'د/ عبدالعزيز سعيد',
            'role': ''
        },
        {
            'name': 'د/ حسام عبدالقوي',
            'role': ''
        },
        {
            'name': 'أ/ محمد عبدالوهاب',
            'role': ''
        },
        {
            'name': 'أ/ شهاب سعيد',
            'role': ''
        },
        {
            'name': 'أ/ عمر عبدالعزيز',
            'role': ''
        },
        {
            'name': 'أ/ مها حمود',
            'role': '',
            'female': true
        },
        {
            'name': 'أ/ بلقيس يحيى',
            'role': '',
            'female': true
        },
        {
            'name': 'أ/ بسام محمد عبده',
            'role': ''
        },
        {
            'name': 'أ/ امل عبدالعزيز',
            'role': '',
            'female': true
        },
    ]
};

export default function TeachersSection() {
    return (
        <div className="flex gap-1 overflow-auto items-stretch w-full p-4 pt-6 sm:max-w-3/4">
            {
                data.teachers.map((item, key) =>
                    <TeacherCard key={key} name={item.name} role={item.role} female={item.female ?? false} />
                )
            }
            {/* <div className="m-4">
                <Button className={"mx-3 bg-sky-100"} text={"الكل"} pathToGo={"teachers"} ><BsFillArrowUpLeftCircleFill className="mr-2" /></Button>
            </div> */}
        </div>
    );
}

function TeacherCard({ name, role, female = false }) {
    return (
        <div className="flex flex-col items-center gap-1 bg-white px-2 py-4 rounded-2xl w-56 min-h-full shrink-0">
            {female ? <SlUserFemale  className="min-w-20 h-20 p-3 bg-sky-50 rounded-full text-sky-950" /> : <FaUserTie className="min-w-20 h-20 p-3 bg-sky-50 rounded-full text-sky-950" />}
            <div className="flex flex-col items-center p-2 gap-1">
                <h3 className="text-xl font-bold">{name}</h3>
                <span className="text-gray-500">{role}</span>
                {/* <span className="text-gray-500 bg-sky-50 w-full text-center py-0.5 rounded-2xl">{degree}</span> */}
            </div>
        </div>
    );
}