# Prosa Mineira: site, cardápio digital e painel

Este pacote tem três páginas:

- `index.html`: o site da cafeteria, com apresentação, destaques, endereço e horário.
- `cardapio.html`: o cardápio digital, que é a página aberta pelo QR Code da mesa.
- `admin.html`: o painel onde você entra com e-mail e senha e cuida de produtos, categorias, informações do site e QR Code.

Enquanto o Firebase não estiver configurado, o site funciona em **modo demonstração**: os produtos de exemplo e as alterações ficam salvos só no navegador em que foram feitos.

---

## 1. Criar o projeto no Firebase (grátis, uns 10 minutos)

1. Acesse https://console.firebase.google.com e clique em **Criar projeto**.
2. Dê o nome **prosa-mineira**. Se esse ID estiver livre, o endereço será `https://prosa-mineira.web.app`, que é o endereço já impresso no QR Code. O Google Analytics pode ficar desligado.
3. No menu **Criação > Firestore Database**, clique em **Criar banco de dados**, escolha a região `southamerica-east1 (São Paulo)` e o **modo de produção**.
4. No menu **Criação > Authentication**, clique em **Vamos começar**, ative o provedor **E-mail/senha** e, na aba **Usuários**, use **Adicionar usuário** para criar o seu e-mail e a sua senha do painel.
5. Em **Configurações do projeto** (ícone de engrenagem), vá em **Seus apps**, clique no ícone **</>** (Web) e registre o app como "site". O Firebase mostra um bloco `firebaseConfig`. Copie os valores para o arquivo `assets/firebase-config.js`.

## 2. Proteger o painel

Abra o arquivo `firestore.rules` e troque `SEU-EMAIL@gmail.com` pelo e-mail criado no passo 4. Assim, só esse e-mail consegue alterar o cardápio. Para liberar mais pessoas, coloque os e-mails separados por vírgula, por exemplo `['voce@gmail.com', 'gerente@gmail.com']`.

## 3. Publicar no ar

No computador (é preciso ter o Node.js instalado), abra o terminal dentro desta pasta e rode:

```
npm install -g firebase-tools
firebase login
firebase use --add            (escolha o projeto prosa-mineira)
firebase deploy
```

O site fica no ar em `https://SEU-PROJETO.web.app`. O cardápio fica em `/cardapio` e o painel em `/admin`.

## 4. Primeiro acesso ao painel

1. Abra `/admin` e entre com o e-mail e a senha que você criou.
2. Na aba **Produtos**, clique em **Carregar cardápio de exemplo** se quiser partir dos produtos de exemplo, ou cadastre os seus do zero.
3. Na aba **Site**, preencha o endereço, o horário, o WhatsApp, o Instagram e o link do Google Maps.
4. Na aba **QR Code**, confira o endereço e baixe o display da mesa.

## Dicas

- **Esgotado:** o botão **Disponível/Esgotado** esconde um item do cardápio sem apagar o produto.
- **Destaque:** os produtos marcados como **Destaque** aparecem na página inicial do site.
- **Fotos:** o painel reduz as fotos automaticamente, então pode enviar direto do celular.
- **Ordem:** o campo **Ordem** define a posição do produto dentro da categoria. O número menor vem primeiro.
- **QR Code:** se o seu endereço final não for `prosa-mineira.web.app`, gere o display novamente pela aba QR Code do painel.
