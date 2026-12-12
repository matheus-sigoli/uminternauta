# Passagem do projeto

Roteiro para quem vai cuidar do uminternauta a partir de agora: ter o projeto no próprio computador, manter o site no ar e publicar material novo.

## 1. Preparar o computador (uma vez só)

1. Instale o **Node.js** (versão LTS) em https://nodejs.org. Precisa ser a 20.9 ou mais nova.
2. Instale o **Git** em https://git-scm.com. Pode aceitar as opções padrão do instalador.
3. Abra o terminal (no Windows: menu Iniciar → "Prompt de Comando" ou "PowerShell") e diga ao Git quem você é:

   ```
   git config --global user.name "Seu Nome"
   git config --global user.email "seu-email-do-github@exemplo.com"
   ```

   Use o mesmo e-mail da conta do GitHub, para que os commits apareçam no seu nome.

## 2. Baixar o projeto

No terminal, vá até a pasta onde quer guardar o projeto (por exemplo, `cd Documents`) e rode:

```
git clone https://github.com/uminternauta/uminternauta
cd uminternauta
npm install
```

O `npm install` baixa as bibliotecas do projeto e demora alguns minutos na primeira vez.

## 3. Ver o site no computador

```
npm run dev
```

Abra http://localhost:3000 no navegador. Para parar, volte ao terminal e aperte `Ctrl + C`.

Enquanto o `npm run dev` estiver rodando, qualquer arquivo que você salvar aparece atualizado no navegador.

## 4. Site no ar (Vercel)

O site está em https://sonsdascampanhas.vercel.app.

1. Entre em https://vercel.com com a sua conta.
2. Se o projeto **sonsdascampanhas** ainda estiver na conta de outra pessoa, ela transfere para você em **Settings → General → Transfer Project**. Aceite o convite que chegar por e-mail.
3. No projeto, abra **Settings → Git** e confira se está ligado ao repositório `uminternauta/uminternauta`, branch `main`.
4. Em **Settings → Environment Variables**, confira se existe `NEXT_PUBLIC_SITE_URL` com o valor `https://sonsdascampanhas.vercel.app` (ou o seu domínio, se um dia tiver um).

Pronto: a partir daí, **cada `git push` na branch `main` publica o site sozinho**, em um ou dois minutos.

## 5. Publicar material novo

O passo a passo completo está em `docs/COMO-ADICIONAR.md`. Em resumo:

1. Coloque o MP3 em `public/audio/<pais>/<eleicao>/`, com nome em minúsculas, sem acento e sem espaço.
2. Cadastre o jingle em `src/data/acervo.ts`.
3. Confira e envie:

   ```
   npm run verificar-acervo
   npm run build
   git add .
   git commit -m "Adiciona jingles do Chile 2005"
   git push
   ```

Se o `npm run build` mostrar erro, não faça o push: o site no ar continua com a versão anterior até o erro ser corrigido.

## 6. Ajustes que ainda faltam

- **E-mail de contato** para pedidos de remoção ou crédito: preencha `emailContato` em `src/lib/site.ts`.
- **Perguntas em aberto** do projeto: estão no fim de `docs/DECISOES.md`.

## Onde está cada coisa

| Quero mudar… | Arquivo |
| --- | --- |
| Jingles, países, eleições, candidatos | `src/data/acervo.ts` |
| Textos do site (PT, EN, ES) | `src/i18n/dicionarios.ts` |
| Nome, link do YouTube, e-mail, data da privacidade | `src/lib/site.ts` |
| Cores e aparência | `src/app/globais.css` |
| Por que o projeto é assim | `docs/DECISOES.md` |
| Segurança e LGPD | `docs/SEGURANCA.md` |
