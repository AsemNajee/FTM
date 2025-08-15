"use client"
import Hero from "@/components/pages/Home/HeroSection";
import Section from "@/components/layouts/Section";
import GoalsSection from "@/components/pages/Home/GoalsSection";
import TeachersSection from "@/components/pages/Home/TeachersSection";
import TextSection from "@/components/pages/Home/TextSection";
import MajorsSection from "@/components/pages/Majors/MajorsSection";
import Contact from "@/components/pages/Register/Contact";

const data = {
	"seen": {
		"title": "رؤية المعهد",
		"content": "أن يكون معهد تقنيات المستقبل الحديث صرحاً تعليمياً متميزاً على مستوى المناطق الريفية، في إعداد وتأهيل كوادر تقنية وطبية وإدارية تمتلك المهارات والمعارف اللازمة لمواكبة متطلبات سوق العمل ."
	},
	"message": {
		"title": "رسالة المعهد",
		"content": "يُعنى معهد تقنيات المستقبل الحديث بتقديم تعليم متوسط عالي الجودة في مجالات الإدارة، والمحاسبة، والبرمجيات، والتسويق، واللغة الإنجليزية، والعلوم الطبية التطبيقية (القبالة، مساعد طبيب، والمختبرات)، من خلال بيئة تعليمية محفّزة وكادر تدريسي مؤهل، مع التركيز على الجانب التطبيقي وربطه باحتياجات المجتمع، للإسهام في النهوض بالتنمية في المناطق الريفية."
	},
};

export default function Home() {
	return (
		<>
			<div className="max-w-7xl mx-auto">
				<Hero />
				<Section title={data.seen.title}>
					<TextSection content={data.seen.content} />
				</Section>

				<Section title={data.message.title}>
					<TextSection content={data.message.content} />
				</Section>

				<Section id={"goals"} title={"اهداف المعهد"} >
					<GoalsSection />
				</Section>

				{/* Done the above */}
				<Section id={"teachers"} title={"ابرز المعلمين"} >
					<TeachersSection />
				</Section>

				<Section id={"majors"} title={"التخصصات المتاحة"}>
					<MajorsSection />
				</Section>

				<Contact id={"contact"} />

				{/* <Section title={"الاسئلة الشائعة"} >
					<Questions />
				</Section> */}
			</div>
		</>
	);
}
