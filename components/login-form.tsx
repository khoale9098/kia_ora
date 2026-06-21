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

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      router.push("/protected");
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
          <Card.Title className="text-2xl font-bold tracking-tight">Login</Card.Title>
          <Card.Description>
            Enter your email below to login to your account
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Form onSubmit={handleLogin} className="space-y-4">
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
              <div className="flex justify-between items-center">
                <Label>Password</Label>
                <Link
                  render={(props: any) => <NextLink href="/auth/forgot-password" {...props} />}
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              Login
            </Button>
            
            <div className="text-center text-sm text-muted-foreground mt-4">
              Don&apos;t have an account?{" "}
              <Link
                render={(props: any) => <NextLink href="/auth/sign-up" {...props} />}
                className="font-semibold text-accent hover:underline"
              >
                Sign up
              </Link>
            </div>
          </Form>
        </Card.Content>
      </Card>
    </div>
  );
}
