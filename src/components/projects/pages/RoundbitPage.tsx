import { RoundbitFrameXlExample } from "~/components/roundbit/examples/RoundbitFrameXlExample";
import {
	ExternalLinks,
	FaqBlock,
	PageTopNav,
	ProjectHero,
	type ProjectPageProps,
	RelatedProjects,
	SectionCard,
} from "./CaseStudyPrimitives";

export function RoundbitPage({
	locale,
	project,
	caseStudy,
	relatedProjects,
}: ProjectPageProps) {
	return (
		<main className="container mx-auto max-w-2xl px-4 py-14 md:py-20">
			<PageTopNav locale={locale} />
			<ProjectHero
				project={project}
				caseStudy={caseStudy}
				locale={locale}
				accentClassName="bg-pink-500/20"
			/>

			<div className="mt-8 space-y-6">
				<RoundbitFrameXlExample />
				<ExternalLinks project={project} locale={locale} />
				{caseStudy.sections.map((section) => (
					<SectionCard key={section.id} section={section} locale={locale} />
				))}
			</div>

			<div className="mt-8 space-y-6">
				<FaqBlock caseStudy={caseStudy} locale={locale} />
			</div>
			<div className="mt-6">
				<RelatedProjects relatedProjects={relatedProjects} locale={locale} />
			</div>
		</main>
	);
}
