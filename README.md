# Agenda de Compromissos

Aplicativo Android de agenda de compromissos, feito em **React Native (Expo SDK 57)** +
**JavaScript** + **SQLite** (via `expo-sqlite`).

## Categorias

| Categoria    | Campos do formulário                              |
|--------------|----------------------------------------------------|
| Aniversário  | Nome, Data de aniversário                          |
| Reunião      | Assunto, Local, Data, Horário                      |
| Consulta     | Especialidade, Data, Local, Horário                |
| Evento       | Nome do evento, Data, Horário, Local               |

Na listagem de **Aniversário**, além dos campos cadastrados, o app calcula e mostra
automaticamente a **Idade** (em anos completos), em relação à data atual do aparelho.
Esse valor é apenas calculado na exibição — não fica salvo no banco, então sempre
reflete a data de hoje.

Cada categoria tem sua própria tela com:
- **Listagem** dos registros salvos (ordenados por data), mostrando cada campo com sua
  respectiva label (ex: "Nome: Maria Silva", "Data: 12/08/2026"), e botões **Editar** e
  **Excluir** (exclusão pede confirmação).
- **Botão flutuante (+)** no canto inferior direito para abrir o modal de novo registro.
- **Modal** para adicionar/editar registro, com botões **Cancelar** e **Salvar**
  (campos obrigatórios são validados antes de salvar). Os campos de data abrem um
  **calendário** (mês/ano navegável — toque no nome do mês/ano para escolher o ano
  diretamente numa lista, útil para pular rápido para anos de nascimento distantes) e os campos de horário abrem um **relógio**
  (seleção de hora e minuto), em vez de digitação livre.

A tela **Home** exibe a logo do app e 4 botões grandes para navegar até cada categoria.
Todas as telas usam cabeçalhos próprios com `SafeAreaView`, e o espaço reservado para a
barra de status usa a mesma cor do cabeçalho de cada página (a barra de status nunca
aparece com uma cor diferente do cabeçalho abaixo dela).

## Estrutura do projeto

```
AgendaCompromissos/
├── App.js                        # Navegação (Stack) + inicialização do banco
├── app.json                      # Configuração do Expo (nome, ícone = logo, etc.)
├── assets/
│   └── logo.png                  # Logo usada na Home e como ícone do app
└── src/
    ├── theme/
    │   └── colors.js              # Paleta de cores extraída da logo
    ├── database/
    │   └── db.js                  # Conexão SQLite + CRUD (API assíncrona expo-sqlite)
    ├── components/
    │   ├── RecordItem.js          # Item de lista (labels + valores, Editar / Excluir)
    │   ├── RecordModal.js         # Modal genérico de cadastro/edição
    │   ├── CalendarPicker.js      # Calendário para seleção de datas
    │   └── TimePicker.js          # Relógio para seleção de horário
    └── screens/
        ├── HomeScreen.js          # Tela inicial com logo e botões de categoria
        ├── CategoryScreen.js      # Tela genérica (lista + modal), reaproveitada por todas
        ├── AniversarioScreen.js   # Configura CategoryScreen para "Aniversário"
        ├── ReuniaoScreen.js       # Configura CategoryScreen para "Reunião"
        ├── ConsultaScreen.js      # Configura CategoryScreen para "Consulta"
        └── EventoScreen.js        # Configura CategoryScreen para "Evento"
```

`CategoryScreen.js` é a peça central: ela recebe (via props) a categoria, os campos do
formulário e a cor de destaque, e cuida de toda a lógica de listar, abrir o modal, salvar,
editar e excluir. Isso evita duplicar código entre as 4 telas — cada uma delas é apenas
uma "configuração fina" da tela genérica, mas cada categoria usa sua própria tabela e seus
próprios campos no banco de dados.

## Paleta de cores (extraída da logo)

| Cor           | Hex        | Uso                                   |
|---------------|------------|----------------------------------------|
| Vermelho      | `#D32B2B`  | Categoria Consulta, botão excluir      |
| Azul-marinho  | `#1B3A6B`  | Categoria Reunião, cabeçalhos          |
| Azul-marinho escuro | `#122645` | Categoria Evento, textos principais |
| Dourado       | `#F5A623`  | Categoria Aniversário, destaques       |
| Fundo         | `#F5F1E8`  | Fundo das telas                        |

## Banco de dados (SQLite)

O arquivo `src/database/db.js` usa a **API assíncrona moderna** do `expo-sqlite`
(`openDatabaseAsync`, `execAsync`, `runAsync`, `getAllAsync`), compatível com o
Expo SDK 57. As 4 tabelas (`aniversarios`, `reunioes`, `consultas`, `eventos`) são
criadas automaticamente na primeira vez que o app abre (veja `initDatabase()`,
chamado em `App.js`).

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) LTS instalado e o app **Expo Go**
(SDK 57) instalado no seu celular Android.

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npx expo start
```

Depois é só escanear o QR code exibido no terminal com o app **Expo Go** no Android,
ou pressionar `a` no terminal para abrir em um emulador Android.

### Se o Expo Go do seu celular for de outra versão de SDK

Se aparecer um erro como *"Project is incompatible with this version of Expo Go"*,
rode:

```bash
npx expo install expo@^<versão_do_seu_expo_go> --fix
```

para alinhar as dependências do projeto com a versão do Expo Go instalada no
celular.

## Gerando um APK (build de produção)

Este projeto usa [EAS Build](https://docs.expo.dev/build/introduction/) para gerar
um APK instalável:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

Ao final, o EAS fornece um link para baixar o `.apk` gerado na nuvem (não é
necessário ter Android Studio instalado).

## Principais dependências

| Pacote                              | Versão   |
|--------------------------------------|----------|
| expo                                  | ~57.0.2  |
| react                                 | 19.2.3   |
| react-native                          | 0.86.0   |
| expo-sqlite                           | ^57.0.0  |
| @react-navigation/native              | ^7.3.7   |
| @react-navigation/native-stack        | ^7.17.9  |
| react-native-screens                  | ^4.16.0  |
| react-native-safe-area-context        | ^5.8.0   |
