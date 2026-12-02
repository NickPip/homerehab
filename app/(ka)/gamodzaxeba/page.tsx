import VisitPage from "../../components/VisitPage";
import { landingMetadata } from "../../lib/locales";

export const metadata = landingMetadata("ka", "visit");

export default function Page() {
  return <VisitPage locale="ka" />;
}
