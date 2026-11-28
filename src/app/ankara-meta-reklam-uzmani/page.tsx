import UzmanLanding, { uzmanMetadata } from "@/components/UzmanLanding";
import { getUzmanPage } from "@/lib/uzman-pages";

const PAGE = getUzmanPage("/ankara-meta-reklam-uzmani");

export const metadata = uzmanMetadata(PAGE);

export default function Page() {
  return <UzmanLanding page={PAGE} />;
}
