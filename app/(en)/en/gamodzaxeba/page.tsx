import VisitPage from "../../../components/VisitPage";
import { landingMetadata } from "../../../lib/locales";

export const metadata = landingMetadata("en", "visit");

export default function Page() {
  return <VisitPage locale="en" />;
}
