import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const loginMutation = trpc.auth.adminLogin.useMutation({
    onSuccess: () => {
      toast.success("Sesión iniciada correctamente");
      // Esperar un poco para que se guarde la cookie
      setTimeout(() => {
        setLocation("/admin");
      }, 500);
    },
    onError: (err) => {
      console.error("[AdminLogin] Error:", err);
      setError(err.message || "Error al iniciar sesión. Verifica tus credenciales.");
      toast.error(err.message || "Error al iniciar sesión");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!email || !password) {
      setError("Email y contraseña son requeridos");
      return;
    }

    try {
      await loginMutation.mutateAsync({ email, password });
    } catch (err) {
      console.error("[AdminLogin] Mutation error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Panel de Administración</CardTitle>
          <CardDescription>Ingresa tus credenciales</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="mt-1 bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                required
                disabled={loginMutation.isPending}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300">Contraseña</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 bg-slate-700 border-slate-600 text-white placeholder-slate-500"
                required
                disabled={loginMutation.isPending}
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-900/20 border border-red-700 rounded text-red-300 text-sm">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <Button
              type="submit"
              disabled={loginMutation.isPending || !email || !password}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50"
            >
              {loginMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                "Iniciar Sesión"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
