import { daysUntil, parseISO } from "../../lib/utils";

export default function groupLabel(date: string) {
  const d = daysUntil(date);
  if (d < 0) return 'Atrasadas';
  if (d === 0) return 'Hoje';
  if (d === 1) return 'Amanhã';
  const dt = parseISO(date);
  return dt.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });
}
