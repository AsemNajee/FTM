"use client"
import { FaUserTie } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { FaLaptopCode } from "react-icons/fa";
import { MdAccountBalanceWallet } from "react-icons/md";
import { GiBabyFace } from "react-icons/gi";
import { FaMicroscope } from "react-icons/fa";
import { RiNurseFill } from "react-icons/ri";

const majors = [
    {
        'title': 'الاقسام الطبية',
        'data':
            [
                {
                    'title': 'مساعد طبيب',
                    'content': '',
                    'min_degree': 60,
                    'icon': 'doctor-helper'
                },
                {
                    'title': 'مختبرات',
                    'content': '',
                    'min_degree': 60,
                    'icon': 'testers'
                },
                {
                    'title': 'قبالة',
                    'content': '',
                    'min_degree': 60,
                    'icon': 'baby'
                },
            ]
    },
    {
        'title': 'الاقسام الادارية',
        'data':
            [
                {
                    'title': 'محاسبة',
                    'content': '',
                    'icon': 'accounting'
                },
                {
                    'title': 'برمجة',
                    'content': '',
                    'icon': 'programming'
                },
                {
                    'title': 'جرافيكس',
                    'content': '',
                    'icon': 'design'
                },
                {
                    'title': 'ادارة اعمال',
                    'content': '',
                    'icon': 'tie'
                }
            ]
    }
];

export default function MajorsSection() {
    return (
        <div className="flex flex-col gap-2">
            {majors.map((section, key) => (
                <div className="flex flex-col gap-2 py-2" key={key}>
                    <h2 className="font-bold text-xl text-center w-full mb-2 mt-4 text-gray-400">{section.title}</h2>
                    <div className="flex flex-col flex-wrap w-full gap-2 sm:flex-row">
                        {section.data.map((major, innerkey) => (
                            <MajorCard title={major.title} content={major.content} key={innerkey}>
                                {getIcon(major.icon ?? '')}
                            </MajorCard>
                        ))}
                    </div>
                    <hr className="h-1 w-10/12 mx-auto rounded-3xl bg-gray-200 border-none" />
                </div>
            ))}
        </div>
    );
}

function MajorCard({ title, content, children }) {
    return (
        <div className="flex gap-1.5 items-center bg-sky-700 text-white p-2 rounded-tl-xl rounded-br-xl not-sm:w-full sm:min-w-5/12 max-w-11/12 mx-auto">
            {children}
            <div>
                <h2 className="font-bold text-lg">{title}</h2>
                <p className="opacity-90">{content}</p>
            </div>
        </div>
    );
}


function getIcon(icon) {
    switch (icon) {
        case 'doctor-helper': return <RiNurseFill />
        case 'testers': return <FaMicroscope />
        case 'baby': return <GiBabyFace />
        case 'accounting': return <MdAccountBalanceWallet />
        case 'programming': return <FaLaptopCode />
        case 'design': return <MdOutlineDesignServices />
        case 'tie': return <FaUserTie />
        default: return <div className="h-36 w-52 bg-blue-400"></div>
    }
}