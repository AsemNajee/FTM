import Hero from "@/components/pages/Home/HeroSection";
import Section from "@/components/layouts/Section";
import GoalsSection from "@/components/pages/Home/GoalsSection";
import TeachersSection from "@/components/pages/Home/TeachersSection";
import TextSection from "@/components/pages/Home/TextSection";
import Questions from "@/components/pages/Home/QuestionsSection";

export default function Home() {
	return (
		<>
			<div className="max-w-7xl mx-auto">
				<Hero />
				<Section title={"رؤية المعهد"}>
					<TextSection content={"أن يكون معهد تقنيات المستقبل الحديث صرحاً تعليمياً متميزاً على مستوى المناطق الريفية، في إعداد وتأهيل كوادر تقنية وطبية وإدارية تمتلك المهارات والمعارف اللازمة لمواكبة متطلبات سوق العمل . "} />
				</Section>

				<Section title={"رسالة المعهد"}>
					<TextSection content={"يُعنى معهد تقنيات المستقبل الحديث بتقديم تعليم متوسط عالي الجودة في مجالات الإدارة، والمحاسبة، والبرمجيات، والتسويق، واللغة الإنجليزية، والعلوم الطبية التطبيقية (القبالة، مساعد طبيب، والمختبرات)، من خلال بيئة تعليمية محفّزة وكادر تدريسي مؤهل، مع التركيز على الجانب التطبيقي وربطه باحتياجات المجتمع، للإسهام في النهوض بالتنمية في المناطق الريفية."} />
				</Section>

				<Section title={"اهداف المعهد"} >
					<GoalsSection />
				</Section>

				{/* Done the above */}
				<Section title={"ابرز المدرسين"} >
					<TeachersSection />
				</Section>

				<Section title={"الاسئلة الشائعة"} >
					<Questions />
				</Section>
			</div>
		</>
	);
}
