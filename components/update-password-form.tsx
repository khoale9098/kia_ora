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
  Alert
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.updateUser({ password });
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
          <Card.Title className="text-2xl font-bold tracking-tight">Reset Your Password</Card.Title>
          <Card.Description>
            Please enter your new password below.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Form onSubmit={handleUpdatePassword} className="space-y-4">
            <TextField isRequired>
              <Label>New password</Label>
              <Input
                type="password"
                placeholder="New password"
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
              Save new password
            </Button>
          </Form>
        </Card.Content>
      </Card>
    </div>
  );
}
