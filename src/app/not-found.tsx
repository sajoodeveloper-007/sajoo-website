import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 pt-20 text-center">
      <h1 className="type-heading text-teal">Page not found</h1>
      <p className="type-lead">The page you are looking for has moved or no longer exists.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
