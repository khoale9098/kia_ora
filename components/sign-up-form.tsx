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
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    if (password !== repeatPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
        },
      });
      if (error) throw error;
      router.push("/auth/sign-up-success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="shadow-lg border border-border/40">
        <Card.Header className="pb-2">
          <Card.Title className="text-2xl font-bold tracking-tight">Sign up</Card.Title>
          <Card.Description>Create a new account</Card.Description>
        </Card.Header>
        <Card.Content>
          <Form onSubmit={handleSignUp} className="space-y-4">
            <TextField isRequired>
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </TextField>
            
            <TextField isRequired>
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </TextField>

            <TextField isRequired>
              <Label>Repeat Password</Label>
              <Input
                type="password"
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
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
              Sign up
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
    </div>
  );
}
