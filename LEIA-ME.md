# Image Clinic: receitas e consultas (app do paciente)

Site onde o paciente vê receitas, próximas consultas, últimas consultas e notícias. Funciona junto com o app da clínica (repositório **image-clinic-dr-michelle**), que tem o passo a passo do servidor.

> **Nunca coloque aqui** dados de pacientes, senhas ou a chave secreta do Supabase. Este repositório é público.

| Arquivo | Para que serve |
|---|---|
| `paciente.js` | As telas deste app |
| `config.js` | Endereço do servidor. `email: false` é só para testes com pessoas inventadas |
| `privacidade.html` | Aviso de privacidade (**rascunho**, precisa de advogado) |
| `sw.js`, `manifest.webmanifest`, `instalar.js` | Ícone na tela inicial, app sem internet e notificações |
| `comum.js`, `servidor.js`, `instalar.js`, `inicio.js`, `estilo.css` | Iguais nos dois sites. Mudou em um, copie para o outro |
