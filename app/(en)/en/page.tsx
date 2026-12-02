import HomePage from "../../components/HomePage";
import { landingMetadata } from "../../lib/locales";

export const metadata = landingMetadata("en", "home");

export default function Page() {
  return <HomePage locale="en" />;
}
