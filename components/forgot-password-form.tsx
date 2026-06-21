"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  Form,
  TextField,
  Label,
  Input,
  Button,
  Link,
  Alert
} from "@heroui/react";
import NextLink from "next/link";
import { useState } from "react";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {success ? (
        <Card className="shadow-lg border border-border/40">
          <Card.Header className="pb-2">
            <Card.Title className="text-2xl font-bold tracking-tight">Check Your Email</Card.Title>
            <Card.Description>Password reset instructions sent</Card.Description>
          </Card.Header>
          <Card.Content>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you registered using your email and password, you will receive
              a password reset email.
            </p>
          </Card.Content>
        </Card>
      ) : (
        <Card className="shadow-lg border border-border/40">
          <Card.Header className="pb-2">
            <Card.Title className="text-2xl font-bold tracking-tight">Reset Your Password</Card.Title>
            <Card.Description>
              Type in your email and we&apos;ll send you a link to reset your password
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <Form onSubmit={handleForgotPassword} className="space-y-4">
              <TextField isRequired>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </TextField>

              {error && (
                <Alert status="danger" className="py-2">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Description className="text-xs">{error}</Alert.Description>
                  </Alert.Content>
                </Alert>
              )}

              <Button type="submit" variant="primary" className="w-full font-medium" isPending={isLoading}>
                Send reset email
              </Button>

              <div className="text-center text-sm text-muted-foreground mt-4">
                Already have an account?{" "}
                <Link
                  render={(props: any) => <NextLink href="/auth/login" {...props} />}
                  className="font-semibold text-accent hover:underline"
                >
                  Login
                </Link>
              </div>
            </Form>
          </Card.Content>
        </Card>
      )}
    </div>
  );
}
