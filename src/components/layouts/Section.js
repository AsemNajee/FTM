import SectionTitle from "@/components/ui/SectionTitle";
import Container from "./Container";

export default function Section(props) {
    return (
        <div className="bg-sky-50 nth-[even]:bg-gray-50 ">
            <Container>
                <div className={props.className ?? "py-6 flex flex-col items-center min-h-80"}>
                    <SectionTitle title={props.title} />
                    {props.children}
                </div>
            </Container>
        </div>
    );
}