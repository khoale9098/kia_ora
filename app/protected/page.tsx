import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { FetchDataSteps } from "@/components/tutorial/fetch-data-steps";
import { Suspense } from "react";
import { Alert, Card } from "@heroui/react";

async function UserDetails() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return JSON.stringify(data.claims, null, 2);
}

export default function ProtectedPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-10 max-w-3xl mx-auto">
      <Alert status="accent">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Description>
            This is a protected page that you can only see as an authenticated user
          </Alert.Description>
        </Alert.Content>
      </Alert>

      <Card className="w-full border border-border/40 shadow-sm">
        <Card.Header className="pb-2">
          <Card.Title className="text-lg font-bold">Your user details</Card.Title>
        </Card.Header>
        <Card.Content>
          <pre className="text-xs font-mono p-4 rounded-lg bg-default max-h-48 overflow-auto border border-border/30">
            <Suspense fallback={<div className="animate-pulse">Loading user claims...</div>}>
              <UserDetails />
            </Suspense>
          </pre>
        </Card.Content>
      </Card>

      <div className="flex flex-col gap-6">
        <h2 className="font-extrabold text-2xl tracking-tight border-b border-border/30 pb-2">
          Next steps
        </h2>
        <FetchDataSteps />
      </div>
    </div>
  );
}
