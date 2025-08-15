import SectionTitle from "@/components/ui/SectionTitle";
import Container from "./Container";

export default function Section({ title, className, id, children }) {
    return (
        <div id={id ?? ''} className="bg-sky-50 nth-[even]:bg-gray-50 ">
            <Container>
                <div className={"py-6 flex flex-col items-center min-h-80 " + className}>
                    <SectionTitle title={title} />
                    {children}
                </div>
            </Container>
        </div>
    );
}