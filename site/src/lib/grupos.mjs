// Grupos do clube. A página /grupo e o Worker (worker/principal.mjs) leem daqui.
// whatsapp: o link de convite do grupo (chat.whatsapp.com/...). Vazio, o botão do WhatsApp não aparece no site
// e /grupo/whatsapp leva para /grupo.
export const GRUPOS = {
  whatsapp: 'https://chat.whatsapp.com/G6WzO9YyIIT699CQ1VuPXX',
  facebook: 'https://www.facebook.com/groups/4153140351654878',
};

// Origem do clique (?origem=), para separar vídeo, bio, blog e anúncio nos registros. Só letras, números e hífen.
export const origemDe = (valor) => String(valor || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'direto';
