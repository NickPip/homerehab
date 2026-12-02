import HomePage from "../components/HomePage";
import { landingMetadata } from "../lib/locales";

export const metadata = landingMetadata("ka", "home");

export default function Page() {
  return <HomePage locale="ka" />;
}
