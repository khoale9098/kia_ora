import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";

export async function AuthButton() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

  return user ? (
    <div className="flex items-center gap-4 text-sm font-medium">
      <span className="opacity-80">Hey, {user.email}!</span>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Link
        href="/auth/login"
        className="button button--sm button--outline font-medium"
      >
        Sign in
      </Link>
      <Link
        href="/auth/sign-up"
        className="button button--sm button--primary font-medium"
      >
        Sign up
      </Link>
    </div>
  );
}
