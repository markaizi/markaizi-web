import UzmanLanding, { uzmanMetadata } from "@/components/UzmanLanding";
import { getUzmanPage } from "@/lib/uzman-pages";

const PAGE = getUzmanPage("/ankara-sosyal-medya-uzmani");

export const metadata = uzmanMetadata(PAGE);

export default function Page() {
  return <UzmanLanding page={PAGE} />;
}
