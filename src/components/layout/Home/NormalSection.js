"use client"
export default function NormalSection({ title, content, children, className }) {
    return (
        <div className={"not-lg:bg-blue-50 not-lg:nth-[even]:bg-gray-50 min-h-60 not-lg:w-full lg:w-1/2 py-4 px-4 flex flex-col items-center " + className}>
            <h2 className="text-xl font-bold text-gray-400">{title}</h2>
            <div className="h-1 bg-gradient-to-t from-blue-800/25 to-white rounded-t-2xl opacity-30 w-24 mb-6"></div>
            {
                content ? <p className="text-center px-3.5 sm:max-w-3/4">{content}</p>
                    : children
            }
        </div>
    );
}