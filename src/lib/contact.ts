import { profile } from "@/data/profile";

const DEFAULT_MESSAGE = "Olá, Breno! Vi seu portfólio e gostaria de conversar.";

/** Link do WhatsApp (wa.me) com mensagem pronta; undefined se não houver telefone. */
export function whatsappLink(message: string = DEFAULT_MESSAGE): string | undefined {
  if (!profile.phone) return undefined;
  const number = profile.phone.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
