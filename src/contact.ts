// Número oficial (o mesmo do Perfil da Empresa no Google e do schema Organization).
const WHATSAPP_NUMBER = '5531973042537';

export const WHATSAPP_DISPLAY = '(31) 97304-2537';
export const WHATSAPP_E164 = `+${WHATSAPP_NUMBER}`;
export const EMAIL = 'fastupmkt@gmail.com';

export function whatsappLink(message = 'Olá! Vim pelo site da Fast Up e quero saber mais sobre os serviços.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
