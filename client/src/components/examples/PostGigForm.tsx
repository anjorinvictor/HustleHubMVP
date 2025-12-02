import { PostGigForm } from "../PostGigForm";

export default function PostGigFormExample() {
  return (
    <PostGigForm 
      onSubmit={(data) => console.log("Gig posted:", data)} 
      isLoading={false}
    />
  );
}
