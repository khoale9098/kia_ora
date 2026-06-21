import { Card } from "@heroui/react";
import { Suspense } from "react";

async function ErrorContent({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      {params?.error ? (
        <p className="text-sm text-muted-foreground">
          Code error: {params.error}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          An unspecified error occurred.
        </p>
      )}
    </>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background text-foreground">
      <div className="w-full max-w-sm">
        <Card className="shadow-lg border border-border/40">
          <Card.Header className="pb-2">
            <Card.Title className="text-2xl font-bold tracking-tight">
              Sorry, something went wrong.
            </Card.Title>
          </Card.Header>
          <Card.Content>
            <Suspense fallback={<div className="animate-pulse">Loading error details...</div>}>
              <ErrorContent searchParams={searchParams} />
            </Suspense>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
