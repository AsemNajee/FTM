"use client"
import { GiProgression } from "react-icons/gi";
import { MdBusiness } from "react-icons/md";
import { MdLocalLibrary } from "react-icons/md";
import { FaMicroscope } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";

// const Data = import('@/data/Goals');

const Data = [
    {
        "title": "تاهيل كوادر مهنية",
        "content": "تأهيل كوادر مهنية قادرة على تلبية متطلبات سوق العمل في المجالات الإدارية والطبية والتقنية."
    },
    {
        "title": "توفير بيئة تعليمية",
        "content": "توفير بيئة تعليمية حديثة تعتمد على التطبيق العملي إلى جانب الجانب النظري."
    },
    {
        "title": "المساهمة في تنمية المجتمع",
        "content": "المساهمة في تنمية المجتمع الريفي من خلال رفده بكفاءات محلية مدرّبة ومؤهلة."
    },
    {
        "title": "تعزيز الشراكة مع القطاعات الاخرى",
        "content": "تعزيز الشراكة مع مؤسسات القطاعين العام والخاص لتوفير فرص تدريب وتشغيل للخريجين."
    },
    {
        "title": "تطوير البرامج التعليمية",
        "content": "تطوير البرامج التعليمية باستمرار لتواكب التطورات العلمية والتقنية."
    }
];


export default function GoalsSection() {
    if (!Data) {
        return (
            <div className="flex gap-1.5 overflow-hidden max-w-full h-64 px-3.5">
                <div className="min-w-64 bg-gray-200 rounded-2xl animate-pulse"></div>
                <div className="min-w-64 bg-gray-200 rounded-2xl animate-pulse"></div>
            </div>
        );
    }

    return (
        <div className="flex not-sm:flex-col sm:flex-row flex-wrap justify-center gap-1 items-center w-full p-4 pt-6 sm:max-w-3/4">
            <GoalCard title={Data[0]?.title} content={Data[0]?.content}>
                <FaUserTie className="min-w-10 h-10 p-3 bg-sky-50 rounded-xl text-sky-700" />
            </GoalCard>
            <GoalCard title={Data[1]?.title} content={Data[1]?.content}>
                <FaMicroscope className="min-w-10 h-10 p-3 bg-sky-50 rounded-xl text-sky-700" />
            </GoalCard>
            <GoalCard title={Data[2]?.title} content={Data[2]?.content}>
                <MdLocalLibrary className="min-w-10 h-10 p-3 bg-sky-50 rounded-xl text-sky-700" />
            </GoalCard>
            <GoalCard title={Data[3]?.title} content={Data[3]?.content}>
                <MdBusiness className="min-w-10 h-10 p-3 bg-sky-50 rounded-xl text-sky-700" />
            </GoalCard>
            <GoalCard title={Data[4]?.title} content={Data[4]?.content}>
                <GiProgression className="min-w-10 h-10 p-3 bg-sky-50 rounded-xl text-sky-700" />
            </GoalCard>
        </div>
    );
}

function GoalCard({ title, content, children }) {
    return (
        <div className="flex flex-col sm:flex-row grow sm:w-72 gap-1 bg- px-2 py-4 rounded-2xl w-full transition ">
            {children}
            <div className="flex flex-col p-2">
                <h3 className="text-xl font-bold">{title ?? "لا عنوان"}</h3>
                <p className="shrink overflow-hidden">{content}</p>
            </div>
        </div>
    );
}