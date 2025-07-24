"use client"
import SectionTitle from "@/components/ui/SectionTitle";
export default function ContentSection({ title, children }) {
    return (
        <div className={"not-lg:bg-sky-50 not-lg:nth-[even]:bg-gray-50 min-h-60 not-lg:w-full lg:w-1/2 py-4 px-4 flex flex-col items-center "}>
            <SectionTitle title={title} />
            <div className="h-1 bg-gradient-to-t from-sky-800/25 to-white rounded-t-2xl opacity-30 w-24 mb-6"></div>
            <div className="w-full p-4 pt-6 sm:max-w-3/4 rounded-2xl">
                {children}
            </div>
        </div>
    );
}