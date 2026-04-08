import { Link } from "wouter";
import { ShieldAlert, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-secondary p-6 rounded-full">
            <ShieldAlert className="w-16 h-16 text-primary" />
          </div>
        </div>
        <div>
          <p className="font-mono text-5xl font-black text-primary mb-2">404</p>
          <h1 className="text-2xl font-bold uppercase tracking-wider">Página Não Encontrada</h1>
          <p className="text-muted-foreground mt-2">A página solicitada não existe no sistema SIPAA.</p>
        </div>
        <Link href="/">
          <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold" data-testid="btn-voltar-home">
            <Home className="w-4 h-4" /> Voltar ao Início
          </Button>
        </Link>
      </div>
    </div>
  );
}
