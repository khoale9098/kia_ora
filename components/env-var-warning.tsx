import Link from "next/link";
import { Chip } from "@heroui/react";

export function EnvVarWarning() {
  return (
    <div className="flex gap-4 items-center">
      <Chip variant="secondary" color="warning" size="sm">
        Supabase steps required
      </Chip>
      <div className="flex gap-2">
        <Link
          href="/auth/login"
          className="button button--sm button--outline font-medium opacity-80"
        >
          Sign in
        </Link>
        <Link
          href="/auth/sign-up"
          className="button button--sm button--primary font-medium opacity-80"
        >
          Sign up
        </Link>
      </div>
    </div>
  );
}
