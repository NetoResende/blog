import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatDateTime(rawDate: string): string{
  const date = new Date(rawDate);
  return format(date, "yyyy/MM/dd 'às' HH:mm:ss' /hs", {
    locale: ptBR
  });
}

export function formatRelativeDate(rawDate: string): string{
  const date = new Date(rawDate);
  return formatDistanceToNow(date,{
    locale: ptBR,
    addSuffix: true
  });
}
