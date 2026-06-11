# YamaFlix Library

YamaFlix Library e um aplicativo Android em React Native com Expo para organizar uma biblioteca pessoal de filmes, series, mangas, HQs e livros. O app carrega um catalogo JSON, exibe capas e metadados, abre videos no player nativo do Expo e PDFs em um leitor integrado por WebView.

Este projeto e uma biblioteca pessoal para arquivos proprios/autorizados. O uso indevido com conteudo sem direitos autorais nao e responsabilidade do projeto.

## Aviso legal

- O app foi criado para uso pessoal, privado e legal.
- Use apenas arquivos proprios, autorais, de dominio publico ou com autorizacao.
- Nao ha scraping, torrent, IPTV, busca automatica de conteudo ou integracao com fontes ilegais.
- O usuario informa manualmente links do Google Drive ou links diretos de arquivos que possui ou tem permissao para usar.

## Tecnologias

- React Native
- Expo
- TypeScript
- Expo Router
- AsyncStorage
- expo-av para reproducao de video
- react-native-webview como alternativa compativel para leitura inicial de PDFs remotos
- EAS Build para gerar APK Android

## Como rodar

Instale as dependencias:

```bash
npm install
```

Inicie o Expo:

```bash
npx expo start
```

Depois, abra no Android pelo Expo Go ou por um build de desenvolvimento.

## Catalogo

O catalogo inicial fica em:

```text
src/data/catalogo.json
```

Ele contem exemplos para:

- Filmes
- Series com temporadas e episodios
- Mangas com capitulos
- HQs com edicoes
- Livros

A camada `src/services/catalogService.ts` carrega o JSON local, faz uma validacao minima e ja deixa um ponto preparado para trocar por uma URL remota no futuro.

## Links do Google Drive

O arquivo precisa estar compartilhado como "qualquer pessoa com o link pode visualizar".

Links comuns como:

```text
https://drive.google.com/file/d/ABC123/view?usp=sharing
```

sao convertidos pelo utilitario `src/utils/drive.ts` para:

```text
https://drive.google.com/uc?export=download&id=ABC123
```

Se o link ja estiver no formato direto, ele e mantido como esta. Se nao for reconhecido, o app usa o link original.

## APK com EAS Build

O arquivo `eas.json` possui o profile `preview` configurado para gerar APK:

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

Para producao, o profile `production` gera Android App Bundle:

```bash
eas build -p android --profile production
```

## Funcionalidades do MVP

- Home com busca, continuar assistindo/lendo, categorias e favoritos.
- Tela de categorias com abas, grid, filtro por genero e busca.
- Tela de detalhes com capa, sinopse, generos, status, favorito e acao principal.
- Tela de serie com temporadas e episodios.
- Player de video para filmes e episodios.
- Leitor de PDF remoto para mangas, HQs e livros.
- Favoritos, progresso, historico e concluidos salvos localmente com AsyncStorage.
- Configuracoes com aviso de uso pessoal, campo preparado para catalogo remoto e limpeza dos dados locais.

## Melhorias futuras

- Painel administrativo para cadastrar conteudos sem editar JSON.
- Catalogo remoto configuravel por URL.
- Download offline dos arquivos proprios/autorizados.
- Suporte completo a CBZ.
- Suporte a EPUB.
- Sincronizacao com Supabase/Firebase.
- Controle por senha local.
- Perfis de usuario.
- Backup do progresso.
