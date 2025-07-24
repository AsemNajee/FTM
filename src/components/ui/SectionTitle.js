export default function SectionTitle({ title }) {
    return (
        <div className="flex rounded-2xl p-2 self-stretch items-center justify-center gap-4 mt-4">
            <div className="h-5 rounded-r-lg bg-sky-100 grow w-full relative after:absolute after:w-0.5 after:h-8 after:top-[-12px] after:bg-sky-300 after:left-0"></div>
            <h2 className="text-xl font-bold text-sky-400 shrink-0">{title}</h2>
            <div className="h-5 rounded-l-lg bg-sky-100 grow w-full relative after:absolute after:w-0.5 after:h-8 after:top-[-12px] after:bg-sky-300 after:right-0 after:rounded"></div>
        </div>
    );
}