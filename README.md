# MeuBolso

O MeuBolso é um aplicativo para quem quer anotar os gastos do dia a dia e saber quanto sobrou. Dá para registrar um salário, um almoço ou uma passagem e ver o saldo mudar na hora. Se você digitou um valor errado, pode corrigir o lançamento direto na lista.

## Funcionalidades

- Login e cadastro com Supabase Auth (e-mail e senha), validação e mensagens de erro.
- Sessão persistida no AsyncStorage, rotas privadas e logout.
- Dashboard com saldo total, receitas e despesas de todos os lançamentos.
- CRUD de lançamentos financeiros com filtros por tipo, atualização ao puxar a lista e confirmação de exclusão.
- Feedback tátil com Expo Haptics ao salvar/excluir e botão de teste no perfil.
- Dados armazenados no Supabase/PostgreSQL, com Row Level Security (RLS) por usuário.

## Como o app foi feito / Tecnologias

Desenvolvi o MeuBolso em JavaScript, com React Native e Expo SDK 58. Usei o React Navigation para organizar as abas Resumo, Lançamentos e Perfil. A Context API mantém os dados das telas em sincronia. É por isso que, ao editar uma despesa na lista, o saldo também muda no Resumo.

O Supabase Auth cuida do login, e o AsyncStorage permite recuperar a sessão quando o app é reaberto. Os lançamentos ficam no PostgreSQL do Supabase, com regras de acesso por usuário. Os valores são guardados em centavos: por exemplo, R$ 12,50 é salvo como 1250, o que evita diferenças de arredondamento ao calcular o saldo.

## Capturas de tela

| Login | Cadastro |
|:---:|:---:|
| <img src="screenshots/Login.png" alt="Tela de login do MeuBolso" width="240"> | <img src="screenshots/Cadastro.png" alt="Tela de cadastro" width="240"> |

| Dashboard | Perfil |
|:---:|:---:|
| <img src="screenshots/dashboard.png" alt="Resumo financeiro" width="240"> | <img src="screenshots/Perfil.png" alt="Perfil do usuário" width="240"> |

| Todos | Receitas | Despesas |
|:---:|:---:|:---:|
| <img src="screenshots/Lancamentos-1.png" alt="Todos os lançamentos" width="200"> | <img src="screenshots/Lancamentos-3.png" alt="Filtro de receitas" width="200"> | <img src="screenshots/Lancamentos-2.png" alt="Filtro de despesas" width="200"> |

## Como executar

### 1. Pré-requisitos

- Node.js 22.13 ou superior (preferencialmente uma versão LTS atual), npm e Git.
- Conta gratuita no [Supabase](https://supabase.com/dashboard).
- Expo Go compatível com SDK 58 instalado no smartphone. Consulte [Expo Go](https://expo.dev/go) se houver incompatibilidade de versão.
- Computador e celular na mesma rede Wi-Fi e conexão com a internet para o Supabase.

### 2. Configurar o Supabase

1. No painel do Supabase, crie um novo projeto (nome sugerido: `meubolso`). Guarde a senha do banco em local privado; ela não é usada no app.
2. Abra **SQL Editor > New query**, copie todo o conteúdo de `supabase/schema.sql` e execute com **Run**. Isso cria a tabela `transactions`, as restrições e as quatro políticas RLS.
3. Em **Authentication**, mantenha o provedor Email habilitado. O cadastro pelo app exige confirmação de e-mail se essa opção estiver habilitada. Para a demonstração, crie um usuário já confirmado pelo painel (passo abaixo), sem desabilitar a confirmação para todos.
4. No botão **Connect** ou nas configurações de API do projeto, copie a Project URL e a chave **Publishable** (ou a chave legada `anon`). Nunca use `service_role`, chave secreta ou senha do banco no aplicativo.
5. Na raiz do projeto, copie `.env.example` para `.env`:

```bash
# Linux/macOS/Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Edite o arquivo `.env`:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_sua_chave
```

As variáveis `EXPO_PUBLIC_` ficam acessíveis no bundle do aplicativo; a segurança dos dados depende das políticas RLS, não de esconder a chave pública. O `.env` está no `.gitignore` para evitar publicar configurações acidentalmente.

### 3. Instalar e iniciar

Abra o terminal na pasta `MeuBolso`:

```bash
npm install
npx expo install --fix
npx expo-doctor
npx expo start
```

O comando `expo install --fix` é obrigatório nesta primeira instalação: alinha as dependências nativas à versão do SDK instalada. Se o Expo Doctor indicar incompatibilidades, corrija antes da apresentação. Versione o `package-lock.json` gerado após a instalação bem-sucedida.

No Android, abra o Expo Go e escaneie o QR Code; no iPhone, use a câmera. Se a rede local bloquear a conexão, tente `npx expo start --tunnel`. Depois de editar o `.env`, reinicie com `npx expo start --clear`.

### 4. Credenciais de teste

| Campo | Valor sugerido |
| --- | --- |
| E-mail | `teste@meubolso.com` |
| Senha | `MeuBolso@2026` |


## Estrutura

```text
MeuBolso/
├── App.js
├── index.js
├── app.json
├── package.json
├── .env.example
├── src/
│   ├── components/    # Botões, campos e cartões reutilizáveis
│   ├── contexts/      # Sessão e estado dos lançamentos
│   ├── navigation/    # Stack pública/privada e abas
│   ├── screens/       # Login, cadastro, dashboard, lista, formulário e perfil
│   ├── services/      # Cliente Supabase e operações CRUD
│   └── utils/         # Cálculos financeiros e feedback tátil
├── supabase/schema.sql
├── screenshots/
├── tests/
└── README.md
```

O `AuthContext` acompanha a sessão do Supabase. O navegador monta apenas o fluxo público ou privado conforme a sessão. O `TransactionContext` compartilha os dados entre dashboard, lista e formulário e é desmontado quando o usuário sai. Os serviços encapsulam as chamadas ao banco. As políticas RLS impedem que uma conta acesse registros de outra conta mesmo por chamadas diretas à API.

## Testes

```bash
npm test
```

Testes unitários para conversão monetária, entradas inválidas, saldo positivo/negativo e lista vazia. Além disso, execute o checklist em `TESTES.md` no dispositivo físico. O app precisa de internet para consultar e modificar os lançamentos; não possui sincronização offline.