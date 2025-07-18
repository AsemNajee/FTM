"use client"
import { GiProgression } from "react-icons/gi";
import { MdBusiness } from "react-icons/md";
import { MdLocalLibrary } from "react-icons/md";
import { FaMicroscope } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import { useState } from "react";

const data = {
    "goals": [
        {
            "title": "تاهيل كوادر مهنية",
            "content": "تأهيل كوادر مهنية قادرة على تلبية متطلبات سوق العمل في المجالات الإدارية والطبية والتقنية.",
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
            "content": "تعزيز الشراكة مع مؤسسات القطاعين العام والخاص لتوفير فرص تدريب وتشغيل للخريجين.",
        },
        {
            "title": "تطوير البرامج التعليمية",
            "content": "تطوير البرامج التعليمية باستمرار لتواكب التطورات العلمية والتقنية."
        },
    ]
};

export default function Goals() {
    return (
        <div className="flex flex-col gap-1 items-center w-full">
            <GoalCard title={data.goals[0].title} content={data.goals[0].content}>
                <FaUserTie className="min-w-10 h-10 p-3 bg-blue-50 rounded-xl text-blue-700" />
            </GoalCard>
            <GoalCard title={data.goals[1].title} content={data.goals[1].content}>
                <FaMicroscope className="min-w-10 h-10 p-3 bg-blue-50 rounded-xl text-blue-700" />
            </GoalCard>
            <GoalCard title={data.goals[2].title} content={data.goals[2].content}>
                <MdLocalLibrary className="min-w-10 h-10 p-3 bg-blue-50 rounded-xl text-blue-700" />
            </GoalCard>
            <GoalCard title={data.goals[3].title} content={data.goals[3].content}>
                <MdBusiness className="min-w-10 h-10 p-3 bg-blue-50 rounded-xl text-blue-700" />
            </GoalCard>
            <GoalCard title={data.goals[4].title} content={data.goals[4].content}>
                <GiProgression className="min-w-10 h-10 p-3 bg-blue-50 rounded-xl text-blue-700" />
            </GoalCard>
        </div>
    );
}

function GoalCard({ title, content, children }) {
    const [showContent, setShowContent] = useState(false);
    return (
        <div onClick={() => setShowContent(!showContent)} className="flex sm:flex-row gap-1 bg-white px-2 py-4 rounded-2xl w-full">
            {children}
            <div className="flex flex-col p-2">
                <h3 className="text-xl font-bold">{title ?? "لا عنوان"}</h3>
                {showContent && <p className="shrink">{content}</p>}
            </div>
        </div>
    );
}