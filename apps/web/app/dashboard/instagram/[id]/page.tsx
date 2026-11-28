import { Suspense } from "react";
import { InstagramHome } from "@street-wolf/instagram/web";

async function Body({ params }: Pick<PageProps<"/dashboard/instagram/[id]">, "params">) {
  const { id } = await params;
  return <InstagramHome id={id} />;
}

export default function InstagramPage({ params }: PageProps<"/dashboard/instagram/[id]">) {
  return (
    <Suspense>
      <Body params={params} />
    </Suspense>
  );
}
