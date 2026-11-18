import { redirect } from "next/navigation";

// The client/pro chooser was removed (client request): "Sign up" on this site goes straight
// to client sign-up. Pros sign up on the stylist dashboard (linked from /join/client).
// Kept as a redirect so old /join links and bookmarks still work.
const page = () => {
    redirect("/join/client");
};

export default page;
