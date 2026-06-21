import { Card } from "@heroui/react";

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background text-foreground">
      <div className="w-full max-w-sm">
        <Card className="shadow-lg border border-border/40">
          <Card.Header className="pb-2">
            <Card.Title className="text-2xl font-bold tracking-tight">
              Thank you for signing up!
            </Card.Title>
            <Card.Description>Check your email to confirm</Card.Description>
          </Card.Header>
          <Card.Content>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You&apos;ve successfully signed up. Please check your email to
              confirm your account before signing in.
            </p>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
