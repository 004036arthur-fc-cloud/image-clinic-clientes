# Image Clinic: app do paciente

Site onde o paciente vê a rotina de produtos que a Dra. Michelle passou e fala com a clínica.
Funciona junto com o repositório **image-clinic-dr-michelle**: os dois usam o mesmo banco de dados (Supabase).

> Versão de teste. **Nunca coloque aqui** dados de pacientes, senhas ou a chave secreta do Supabase.

## Colocar no ar (GitHub Pages)
1. Envie todos os arquivos desta pasta para a raiz do repositório (o `index.html` precisa ficar na raiz).
2. No repositório: **Settings > Pages**. Em Branch, escolha **main** e **/ (root)** e clique em **Save**.
3. Em uns 2 minutos o site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Ligar ao Supabase
O arquivo `config.js` já tem o endereço do projeto e a chave **publishable** (pode ficar pública).
No Supabase, em **Authentication > URL Configuration**, coloque o endereço deste site em **Site URL**.

## O que tem aqui
| Arquivo | Para que serve |
|---|---|
| `index.html` e `app.js` | As telas do app |
| `config.js` | Endereço do servidor. `email:false` = cadastro sem mandar e-mail (só para testes) |
| `privacidade.html` | Aviso de privacidade (**rascunho**, precisa de advogado) |
| `manifest.webmanifest`, `sw.js`, `instalar.js`, `icone/` | Deixam instalar no celular como app |
| `img/`, `font/` | Fotos e letras |
| `_headers` | Proteções extras (usado no Netlify; o GitHub ignora) |
