"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const logout = async () => {
    setIsPending(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/auth/login");
    } catch (e) {
      setIsPending(false);
    }
  };

  return (
    <Button variant="ghost" size="sm" onPress={logout} isPending={isPending}>
      Logout
    </Button>
  );
}
