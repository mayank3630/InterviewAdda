"use client";

import { useAppLocale } from "@/components/app-locale-provider";
import { InterviewAddaLogo } from "@/components/ui/interviewadda-logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useAppLocale();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast({
        title: "Missing fields",
        description: "Please enter email and password",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      console.log("Attempting login:", email);

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim(),
        });

      console.log("Supabase response:", {
        data,
        error,
      });

      if (error) {
        toast({
          title: "Login Failed",
          description: error.message,
          variant: "destructive",
        });
        return;
      }

      if (!data.session) {
        toast({
          title: "Session Error",
          description: "No session returned from Supabase",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success",
        description: "Login successful",
      });

      router.refresh();

      setTimeout(() => {
        router.push("/dashboard");
      }, 500);

    } catch (err: any) {
      console.error("Unexpected error:", err);

      toast({
        title: "Unexpected Error",
        description:
          err?.message || "Something went wrong",
        variant: "destructive",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <InterviewAddaLogo size={64} className="mx-auto mb-2" />

        <CardTitle className="font-heading text-2xl">
          {t("auth.welcomeBack")}
        </CardTitle>

        <CardDescription>
          {t("auth.signInSubtitle")}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="space-y-2">
            <Label htmlFor="email">
              {t("auth.email")}
            </Label>

            <Input
              id="email"
              type="email"
              placeholder={t("auth.emailPlaceholder")}
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">
              {t("auth.password")}
            </Label>

            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />
          </div>

          <Button
            className="w-full"
            type="submit"
            disabled={loading}
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}

            {t("auth.signIn")}
          </Button>

        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          {t("auth.noAccount")}{" "}
          <Link
            href="/register"
            className="text-primary hover:underline"
          >
            {t("auth.signUp")}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}