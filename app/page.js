import HomeView from "@/components/public/HomeView";
import { getPage } from "@/lib/cms/pages";

export const dynamic = "force-dynamic";

export default async function Page() {
  const page = await getPage("home", "published");
  return <HomeView sections={page?.sections || []} />;
}
