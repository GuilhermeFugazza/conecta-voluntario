const DIAS_DA_SEMANA = ['dom.', 'seg.', 'ter.', 'qua.', 'qui.', 'sex.', 'sáb.'];
const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

function doisDigitos(valor: number) {
  return String(valor).padStart(2, '0');
}

function mesmoDia(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  );
}

export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`;
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${horas}h` : `${horas}h${doisDigitos(resto)}`;
}

export function formatarHora(iso: string): string {
  const data = new Date(iso);
  return `${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`;
}

export function formatarDataCurta(iso: string): string {
  const data = new Date(iso);
  return `${DIAS_DA_SEMANA[data.getDay()]}, ${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}`;
}

export function formatarDataLonga(iso: string): string {
  const data = new Date(iso);
  return `${data.getDate()} de ${MESES[data.getMonth()]} de ${data.getFullYear()}`;
}

export function formatarDiaRelativo(iso: string, agora: Date): string {
  const data = new Date(iso);
  if (mesmoDia(data, agora)) return 'Hoje';
  const amanha = new Date(agora);
  amanha.setDate(amanha.getDate() + 1);
  if (mesmoDia(data, amanha)) return 'Amanhã';
  return formatarDataCurta(iso);
}

export function aplicarMascaraData(texto: string): string {
  const numeros = texto.replace(/\D/g, '').slice(0, 8);
  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

export function aplicarMascaraHora(texto: string): string {
  const numeros = texto.replace(/\D/g, '').slice(0, 4);
  if (numeros.length <= 2) return numeros;
  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}
