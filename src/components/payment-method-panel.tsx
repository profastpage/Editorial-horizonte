'use client';

import { ExternalLink, QrCode, Smartphone, Building2, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PaymentMethodPanelProps {
  method: string;
  total: number;
}

const PAYPAL_PAYMENT_URL =
  process.env.NEXT_PUBLIC_PAYPAL_URL || 'https://www.paypal.com/paypalme/editorialhorizonte';

export function PaymentMethodPanel({ method, total }: PaymentMethodPanelProps) {
  const formattedTotal = `S/ ${total.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  if (method === 'YAPE') {
    return (
      <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-3.5 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-36 sm:w-40 shrink-0 rounded-xl bg-white p-1 border border-purple-500/20 shadow-xs overflow-hidden">
          <img src="/payments/yape-qr.jpg" alt="Código QR Yape oficial" className="w-full h-auto object-contain rounded-lg" />
        </div>
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-300">
            <QrCode className="size-3.5" />
            <span>Pago directo con Yape</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Escanea el QR a nombre de <strong className="text-foreground">Juan Humberto Damonte Valencia</strong> o yapea{' '}
            <strong className="text-foreground">{formattedTotal}</strong> al{' '}
            <strong className="text-foreground">+51 955 637 859</strong>. Luego confirma tu pedido para enviarnos la captura por WhatsApp.
          </p>
        </div>
      </div>
    );
  }

  if (method === 'PLIN') {
    return (
      <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3.5 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-36 sm:w-40 shrink-0 rounded-xl bg-white p-1 border border-cyan-500/20 shadow-xs overflow-hidden">
          <img src="/payments/plin-qr.jpg" alt="Código QR Plin oficial" className="w-full h-auto object-contain rounded-lg" />
        </div>
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-300">
            <Smartphone className="size-3.5" />
            <span>Pago directo con Plin</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Escanea el QR a nombre de <strong className="text-foreground">Juan Humberto Damonte Valencia</strong> o plinea{' '}
            <strong className="text-foreground">{formattedTotal}</strong> al{' '}
            <strong className="text-foreground">+51 955 637 859</strong>. Al confirmar tu pedido podrás enviar el comprobante directo por WhatsApp.
          </p>
        </div>
      </div>
    );
  }

  if (method === 'PAYPAL') {
    return (
      <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300">
            Pago Internacional / Tarjeta vía PayPal
          </span>
          <span className="text-xs font-bold text-foreground">{formattedTotal}</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Abre nuestro enlace oficial de PayPal para completar el pago con tu cuenta o tarjeta de crédito/débito, y luego presiona <strong>Confirmar pedido</strong>.
        </p>
        <Button type="button" variant="outline" size="sm" asChild className="w-full rounded-lg border-blue-500/40 text-blue-700 dark:text-blue-300 hover:bg-blue-500/10 gap-1.5 font-semibold">
          <a href={PAYPAL_PAYMENT_URL} target="_blank" rel="noopener noreferrer">
            <span>Ir al Link de Pago PayPal</span>
            <ExternalLink className="size-3.5" />
          </a>
        </Button>
      </div>
    );
  }

  if (method === 'TRANSFERENCIA') {
    return (
      <div className="rounded-xl border border-border/70 bg-muted/30 p-3 text-xs text-muted-foreground flex items-start gap-2">
        <Building2 className="size-4 text-primary shrink-0 mt-0.5" />
        <span>Transferencia bancaria BCP / BBVA / Interbank. Al confirmar el pedido te enviamos los números de cuenta oficiales por WhatsApp y correo.</span>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/70 bg-muted/30 p-3 text-xs text-muted-foreground flex items-start gap-2">
      <Banknote className="size-4 text-primary shrink-0 mt-0.5" />
      <span>Pago contra entrega / efectivo al retirar en nuestra sede de Jirón Sucre 470, San Miguel.</span>
    </div>
  );
}
