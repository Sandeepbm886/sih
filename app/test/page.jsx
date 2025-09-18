import { currentUser } from "@clerk/nextjs/server";

export default async function TestPage() {
  const user = await currentUser();

  console.log("User metadata:", user?.publicMetadata); 
  console.log("Private metadata:", user?.privateMetadata);

  return (
    <pre>{JSON.stringify(user, null, 2)}</pre>
  );
}
