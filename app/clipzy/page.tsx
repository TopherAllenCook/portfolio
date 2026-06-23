import { redirect } from "next/navigation";

// The Clipzy-style design is now the main site, so this prototype route
// just forwards to the home page.
export default function ClipzyRedirect() {
  redirect("/");
}
