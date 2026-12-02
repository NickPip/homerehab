import HomePage from "../../components/HomePage";
import { landingMetadata } from "../../lib/locales";

export const metadata = landingMetadata("ru", "home");

export default function Page() {
  return <HomePage locale="ru" />;
}
