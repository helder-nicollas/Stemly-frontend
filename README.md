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
- **Radix UI** dá o comportamento de `Button`, `Toggle`, `Slider`, `Tooltip`, `Dropdown` e
  `ConfirmDialog`: teclado, foco e posição. O visual é nosso.

## Organização

Como no backend, cada funcionalidade tem a sua pasta. Os nomes dos arquivos são em
minúsculas, separados por hífen, como `use-auth.ts`.

```text
src/
  app.tsx              rotas, e quem pode ver cada tela
  layout.tsx           cabeçalho das telas de quem está logado
  components/          componentes compartilhados, cada um na sua pasta
  helpers/             funções simples, como as de formatação
  shared/              acesso à API e cache do React Query
  features/
    account/           minha conta
    auth/              cadastro, login e logout
    library/           envio e lista de músicas
    player/            player com as faixas e o metrônomo
    subscriptions/     assinaturas
```

## Design system

Os componentes ficam em `src/components`, cada um em uma pasta com o seu CSS, como
`button/button.tsx` e `button/button.css`. As cores ficam em variáveis
no `src/index.css`.

```tsx
<Button type="submit">Entrar</Button>
<Button variant="quiet">Sair</Button>
<Input label="E-mail" type="email" error={errors.email?.message} {...register('email')} />

<Dropdown trigger={<Button>Abrir</Button>}>
  <DropdownItem asChild>
    <Link to="/account">Minha conta</Link>
  </DropdownItem>
  <DropdownItem onSelect={sair}>Sair</DropdownItem>
</Dropdown>
```

O `Button` tem seis variantes: `primary` (padrão), `quiet`, `ghost` (sem fundo), `danger`,
`icon` e `round`. Ele não aceita `disabled`: use `isLoading` durante uma espera e `disabledReason` para
desativar explicando o motivo. Com `asChild`, um link ganha o visual do botão. Para ligar e
desligar algo, use o `Toggle`, e para escolher um valor, o `Slider`. Para uma ação sem volta, use o `ConfirmDialog`, como em
`features/library/delete-music-button.tsx`.
