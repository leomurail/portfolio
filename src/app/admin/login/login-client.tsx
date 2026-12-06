"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { login, setupAdmin } from "@/lib/actions/auth";
import { Button } from "@/ui/components/ui/button";
import { Input } from "@/ui/components/ui/input";
import { Label } from "@/ui/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/ui/components/ui/card";

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AdminLoginForm({
  sessionExpired,
}: {
  sessionExpired?: boolean;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(0);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = setInterval(() => {
      setLockSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [lockSeconds]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lockSeconds > 0) return;

    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await login(formData);

    if (result.success) {
      router.replace("/admin/projects");
      router.refresh();
      return;
    }

    setError(result.error || "Identifiant ou mot de passe incorrect.");
    if (result.locked && result.retryAfterSeconds) {
      setLockSeconds(result.retryAfterSeconds);
    }
    setLoading(false);
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-2xl">Back-Office</CardTitle>
        </div>
        <CardDescription>
          Connectez-vous avec votre compte administrateur pour gérer le
          portfolio.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          {sessionExpired && !error && (
            <p className="rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
              Votre session a expiré (durée maximale 1 heure). Veuillez vous
              reconnecter.
            </p>
          )}

          <div className="grid gap-2">
            <Label htmlFor="username">Identifiant</Label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              maxLength={64}
              required
              disabled={loading || lockSeconds > 0}
              placeholder="admin"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">Mot de passe</Label>
            <div className="relative flex w-full items-center">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                maxLength={128}
                required
                disabled={loading || lockSeconds > 0}
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 flex items-center justify-center rounded-sm bg-transparent p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm font-medium text-red-500" role="alert">
              {error}
            </p>
          )}

          {lockSeconds > 0 && (
            <p className="text-xs text-muted-foreground">
              Nouvel essai disponible dans {formatCountdown(lockSeconds)}.
            </p>
          )}
        </CardContent>
        <CardFooter>
          <Button
            className="w-full"
            type="submit"
            disabled={loading || lockSeconds > 0}
          >
            {loading
              ? "Vérification..."
              : lockSeconds > 0
                ? `Verrouillé (${formatCountdown(lockSeconds)})`
                : "Se connecter"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export function AdminSetupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await setupAdmin(formData);

    if (result.success) {
      router.replace("/admin/projects");
      router.refresh();
      return;
    }

    setError(result.error || "Impossible de créer le compte administrateur.");
    setLoading(false);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <CardTitle className="text-2xl">
            Initialisation Administrateur
          </CardTitle>
        </div>
        <CardDescription>
          Aucun compte administrateur n&apos;est encore enregistré en base. Créez
          votre accès unique — cet écran sera définitivement verrouillé après
          validation.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="setup-username">Identifiant administrateur</Label>
            <Input
              id="setup-username"
              name="username"
              type="text"
              autoComplete="username"
              minLength={3}
              maxLength={64}
              required
              disabled={loading}
              placeholder="ex: leo.admin"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="setup-password">Mot de passe</Label>
            <div className="relative flex w-full items-center">
              <Input
                id="setup-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
                required
                disabled={loading}
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 flex items-center justify-center rounded-sm bg-transparent p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Minimum 12 caractères avec majuscule, minuscule, chiffre et
              caractère spécial.
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="setup-confirm">Confirmer le mot de passe</Label>
            <Input
              id="setup-confirm"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
              disabled={loading}
            />
          </div>

          {error && (
            <p className="text-sm font-medium text-red-500" role="alert">
              {error}
            </p>
          )}
        </CardContent>
        <CardFooter>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading
              ? "Création sécurisée..."
              : "Créer le compte administrateur"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
