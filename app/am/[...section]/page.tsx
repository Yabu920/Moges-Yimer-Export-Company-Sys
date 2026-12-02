import { ContentPage, sectionMetadata, type SectionProps } from "../../content-pages";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: SectionProps) {
  return sectionMetadata("am", params);
}

export default function Page(props: SectionProps) {
  return <ContentPage {...props} language="am"/>;
}
