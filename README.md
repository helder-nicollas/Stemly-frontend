# Stemly-frontend

Interface em React do Stemly: envia uma música e toca a voz, a bateria, o baixo e os
outros instrumentos separadamente.

## Rodar

Requer Node.js 22.12 ou mais novo, e o `Stemly-backend` rodando (banco, API e worker).

```powershell
npm install
npm run dev
```

Abra http://localhost:5173. O Vite repassa os pedidos de `/api` para a API em
http://127.0.0.1:8000, como configurado em `vite.config.ts`.

## Verificar o código

```powershell
npm run lint
npm run build
```

## Bibliotecas

- **React Query** busca os dados da API, guarda em cache e consulta de novo enquanto uma
  música está na fila.
- **React Hook Form** controla os formulários.
- **Zod** define as regras dos formulários e confere o formato das respostas da API.
- **React Router** cuida dos endereços das telas.
- **Sonner** mostra os toasts.
- **Radix UI** dá o comportamento de `Button`, `Toggle`, `Switch`, `Slider`, `Tooltip`, `Dropdown`, `Popover` e
  `ConfirmDialog`: teclado, foco e posição. O visual é nosso.

## Organização

Como no backend, cada funcionalidade tem a sua pasta. Os nomes dos arquivos são em
minúsculas, separados por hífen, como `use-session.ts`.

```text
src/
  app.tsx              rotas, e quem pode ver cada tela
  layout.tsx           sidebar das telas de quem está logado, e os itens do menu
  components/          componentes compartilhados, cada um na sua pasta
  helpers/             funções simples, como as de formatação
  hooks/               hooks usados por mais de uma parte do app
  shared/              acesso à API, sessão, schemas comuns e cache do React Query
  features/
    account/           minha conta
    check-email/       aviso para abrir o e-mail, e o reenvio
    confirm-email/     página do link que confirma o cadastro
    library/           envio e lista de músicas
    login/             entrada na conta
    metronome/         metrônomo solto, que funciona sem música
    player/            player com as faixas, a linha do tempo e o metrônomo
    preferences/       preferências do metrônomo e da aparência
    signup/            cadastro
    subscriptions/     assinaturas
```

Na raiz de cada feature fica só a página chamada nas rotas, com o CSS dela. O resto se divide
assim, e uma pasta só existe quando há algo para pôr nela:

```text
player/
  player-page.tsx
  player-page.css
  components/          uma pasta por componente
    timeline/
      index.tsx        importado como './components/timeline'
      timeline.css
  hooks/
  utils/               funções puras e schemas
  services/            o que toca o áudio e guarda estado
```

Um import que sai da feature usa `@/`, que aponta para `src/`, como `@/components/button`.
Dentro da feature, ele é relativo, como `../../utils/tempo`.

Uma feature não importa de outra. O que serve a mais de uma vai para `src/components`,
`src/hooks` ou `src/shared`.

## Confirmação do cadastro

| Rota | Envia | Recebe |
|---|---|---|
| `POST /auth/confirmation-email` | `email` | 202, mesmo se não houver o que enviar |
| `POST /auth/confirm-email/check` | `token` | `email`, sem gastar o link |
| `POST /auth/confirm-email` | `token`, `password` | 204, e grava o cookie de login |

- **Login antes de confirmar:** 403, e a tela leva para "Confira seu e-mail".
- **Link vencido ou usado:** 410, e a tela oferece um novo.
- **O token** vem depois do `#` do endereço, parte que o navegador não envia ao servidor.

## Minha conta

| Rota | Envia | Recebe |
|---|---|---|
| `GET /auth/me` | | `id`, `name`, `email`, `created_at` |
| `PATCH /account` | `name` | o usuário atualizado, como em `/auth/me` |
| `GET /account/usage` | | `musics_count`, `storage_bytes` |
| `POST /account/delete` | `password` | 204, e apaga o cookie de login |

- **Senha errada:** 422 com o campo em `errors`. Um 401 encerraria a sessão no app inteiro.
- **Apagar com uma música sendo separada:** 409.

## Preferências

Ficam no navegador, em `localStorage`, e não acompanham a pessoa em outro aparelho. O
`src/shared/preferences.ts` guarda os valores e os padrões, e o hook `usePreferences` lê.

- **Metrônomo:** o volume é o inicial de cada música. O som e o destaque valem para todas.
- **Tema:** claro, escuro (padrão) ou o do sistema. Um script no `index.html` aplica o tema
  salvo antes de a tela aparecer, para ela não piscar em outra cor.

## Metrônomo solto

A tela `/metronome` toca o clique sem música, e tudo acontece no navegador. A última
configuração fica em `localStorage`, separada das preferências do player.

- **Precisão:** o `src/features/metronome/services/metronome-engine.ts` agenda cada clique com
  uma folga curta, no relógio do áudio. Um `setTimeout` por clique atrasaria com a página
  ocupada.
- **Mudanças:** andamento, subdivisão e quantidade de tempos valem a partir do próximo tempo.
- **Tempos:** de 1 a 12, sem fórmula de compasso. Cada um pode ser forte, normal ou mudo.
  O mudo cala também as subdivisões dele.
- **Atalhos:** espaço inicia e para, e T marca o andamento.

## Metrônomo do player

O clique só toca onde o andamento é fixo, como em uma gravação com click. Um clique
fora do tempo atrapalha mais do que a falta dele.

- **Trecho fixo:** pelo menos 128 batidas seguidas, a até 30 ms de um click constante.
  Nas 128 primeiras, até 10% podem fugir. O trecho acaba após 8 batidas seguidas fora.
- **Trecho solto:** o metrônomo fica mudo, e a tela mostra "BPM indefinido".
- **Mudança de andamento:** cada trecho fixo tem o próprio BPM.
- **Clique forte:** marca o tempo 1 e segue a fórmula de compasso escolhida. Dá para desligar
  nas preferências.
- **Sons:** são gerados em `src/shared/click-track.ts`, sem arquivos de áudio.

Limites conhecidos: um trecho com click de menos de 128 batidas fica mudo, e uma banda
muito firme pode passar como se tivesse click.

Os valores ficam em `src/features/player/utils/tempo.ts`.

## Linha do tempo

Fica acima das faixas e usa os mesmos trechos do metrônomo.

- **Cabeçalho:** o BPM de cada trecho. Clicar leva ao começo dele.
- **BPM indefinido:** listras no lugar da régua, porque ali os compassos não são confiáveis.
- **Régua e linhas:** seguem os compassos, e não os segundos. A quantidade depende da largura
  da tela: a distância mínima entre elas fica em `src/features/player/utils/bars.ts`.
- **Celular:** só o cabeçalho e a régua. As linhas passariam por cima dos controles.
- **Música sem batidas:** a linha do tempo não aparece.

## Design system

Os componentes ficam em `src/components`, cada um em uma pasta com o seu CSS, como
`button/index.tsx` e `button/button.css`. O import é sempre pela pasta, como
`@/components/button`, e não há um `index.ts` único que exporte todos. As cores ficam em
variáveis no `src/index.css`.

Há um tema claro e um escuro. Cada cor é escrita uma vez, com os dois valores, como em
`light-dark(claro, escuro)`. A variável tem o nome da função dela, e não da cor, e um componente
nunca usa um valor fixo:

| Variável | Uso |
|---|---|
| `--bg`, `--surface`, `--raised` | fundo da tela, moldura e campos, botões |
| `--floating` | menus, caixas e janelas que abrem por cima da tela |
| `--text`, `--text-muted` | texto e texto discreto |
| `--on-text`, `--on-color`, `--on-dark` | texto sobre a cor do texto, sobre uma cor viva e sobre um fundo sempre escuro |
| `--line`, `--line-strong`, `--focus` | divisória, borda de campo e foco do teclado |
| `--danger`, `--danger-soft`, `--danger-solid` | texto, fundo de aviso e botão |
| `--success`, `--warning` | pronto ou ligado, e em andamento |
| `--vocals`, `--drums`, `--bass`, `--other` | cor de cada instrumento. Não use para um estado |
| `--track-*` | fundo de cada faixa no player |

```tsx
<Button type="submit">Entrar</Button>
<Button variant="quiet">Sair</Button>
<Loading label="Preparando a música" progress={0.4} />
<Input label="E-mail" type="email" placeholder="Ex. joao@email.com" error={errors.email?.message} {...register('email')} />

<Dropdown trigger={<Button>Abrir</Button>}>
  <DropdownItem asChild>
    <Link to="/account">Minha conta</Link>
  </DropdownItem>
  <DropdownItem onSelect={sair}>Sair</DropdownItem>
</Dropdown>
```

Todo campo de texto tem um `placeholder` com um exemplo genérico, no formato "Ex. João da Silva",
"Ex. joao@email.com" ou "Ex. Minha música", e nunca com o nome de algo real. Ele some ao digitar,
então o `label` continua obrigatório. A senha é a exceção: um exemplo pareceria um campo já
preenchido ou uma sugestão de senha.

Para abrir uma caixa com controles, como a do metrônomo, use o `Popover`. O `Dropdown` é só para
listas de ações.

Para avisar que algo terminou, use o `toast` do Sonner, como em `toast.success('Nome salvo')`. O
visual fica no `Toaster`, que já está no `main.tsx`. Um toast some, então ele só serve para o que
a pessoa pode perder sem problema:

- **Use toast:** uma ação que deu certo, ou uma falha que dá para repetir ali mesmo, com
  `duration: Infinity` e um botão "Tentar de novo".
- **Deixe na tela, com `Message` ou no campo:** erro de formulário, de envio, de uma janela de
  confirmação ou de uma página que não carregou.

A `Sidebar` e o `PageHeader` formam a moldura das telas de quem está logado. Cada tela começa
com o seu `PageHeader`, e um item novo do menu entra na lista `FEATURES` do `layout.tsx`.

A altura dos controles vem de `--control-size`: 36px com o mouse e 44px no toque.

O `Button` tem sete variantes: `primary` (padrão), `quiet`, `ghost` (sem fundo), `danger`,
`icon`, `icon-danger` (vermelho só no hover e no foco) e `round`. Ele não aceita `disabled`: use
`isLoading` durante uma espera e `disabledReason` para desativar explicando o motivo. Com
`asChild`, um link ganha o visual do botão. Para ligar e desligar um recurso, use o `Switch`.
Para um botão que fica apertado, como o mudo e o solo, use o `Toggle` (variantes `neutral`,
`red` e `yellow`), e para escolher um valor, o `Slider`. Para escolher uma opção de uma lista
curta, use o `Select`, ou o `Segmented` se couberem todas à vista. As telas de texto e
formulário usam a `PageSection` dentro de `.page-narrow`, com `<hr />` entre elas. Para uma ação
sem volta, use o `ConfirmDialog`, como em `features/library/components/delete-music-button`.
