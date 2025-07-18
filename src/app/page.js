import Goals from "@/components/layout/Home/Goals";
import Hero from "@/components/layout/Home/Hero";
import NormalSection from "@/components/layout/Home/NormalSection";
import Teachers from "@/components/layout/Teachers";
import Questions from "@/components/layout/Questions";

export default function Home() {
	return (
		<>
			<Hero />
			<div className="sm:flex sm:flex-wrap sm:flex-row">
				<NormalSection title={"رؤية المعهد"} content={"أن يكون معهد تقنيات المستقبل الحديث صرحاً تعليمياً متميزاً على مستوى المناطق الريفية، في إعداد وتأهيل كوادر تقنية وطبية وإدارية تمتلك المهارات والمعارف اللازمة لمواكبة متطلبات سوق العمل . "} />
				<NormalSection title={"رسالة المعهد"} content={"يُعنى معهد تقنيات المستقبل الحديث بتقديم تعليم متوسط عالي الجودة في مجالات الإدارة، والمحاسبة، والبرمجيات، والتسويق، واللغة الإنجليزية، والعلوم الطبية التطبيقية (القبالة، مساعد طبيب، والمختبرات)، من خلال بيئة تعليمية محفّزة وكادر تدريسي مؤهل، مع التركيز على الجانب التطبيقي وربطه باحتياجات المجتمع، للإسهام في النهوض بالتنمية في المناطق الريفية."} />
				<NormalSection title={"اهداف المعهد"} >
					<Goals />
				</NormalSection>
				<NormalSection className={"px-0"} title={"ابرز المدرسين"} >
					<Teachers />
				</NormalSection>
				<NormalSection className={"px-0"} title={"ابرز المدرسين"} >
					<Questions />
				</NormalSection>
			</div>
		</>
	);
}
