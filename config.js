// Endereço do servidor (Supabase: Project Settings > API Keys).
// A chave "publishable" pode ficar aqui: quem protege os dados é o banco. A chave SECRETA, nunca.
const CFG = {
  app: 'paciente',
  url: 'https://ehkhbjrdijzzrguvlrgm.supabase.co',
  chave: 'sb_publishable_fCV4KRVnNLwW21dJtThfQQ_Vk65nulN',
  // false = cadastro sem conferir o e-mail, SÓ para testes com pessoas inventadas.
  // Troque para true depois de configurar o envio de e-mails no Supabase (passo 5 do LEIA-ME).
  email: false,
  teste: true,          // mostra o aviso "versão de teste" no rodapé
  termo: '1',           // versão do aviso de privacidade
  instagram: 'michelledinizdermato',
  whatsapp: '5531984256223',
};
