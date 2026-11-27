# FrotaFácil — apresentação técnica animada
**Grupo 5 • IFPI Campus Campo Maior • ADS • Estrutura de Dados I**

Esta versão substitui a gestão simulada da primeira versão por **uma vitrine conceitual**. Não existem cadastro real, busca real, remoção real, banco de dados, aluguel ou autenticação.

O site possui somente a capa da empresa fictícia e a apresentação didática em React, com os exemplos predefinidos inspirados no PowerPoint de Lista Sequencial Estática (a partir do slide 11). Os arquivos C correspondem ao projeto do PDF. O React não executa C: ele mostra uma representação visual das etapas dos algoritmos.

## Executar no Visual Studio Code

1. Instale Node.js (recomendamos Node 22 LTS), Git e Visual Studio Code.
2. Extraia o ZIP e abra a pasta FrotaFacil no VS Code.
3. Terminal > Novo Terminal. Confirme que package.json está na pasta.
4. Execute:

```bash
npm ci
npm run dev
```

5. Abra o endereço indicado no terminal (normalmente http://localhost:5173).
6. Clique em **Iniciar apresentação**. Se o PowerShell bloquear npm.ps1, abra o terminal cmd ou use npm.cmd.

## Controles da apresentação

- **Próxima etapa / Voltar:** avanço manual por quadro; atravessa capítulos.
- **Reproduzir / Pausar:** animação automática dentro do capítulo; ao chegar ao fim, pausa.
- **Reiniciar:** volta à primeira etapa atual.
- **Velocidade:** 0,7×, 1× ou 1,7×.
- **Roteiro:** selecione qualquer capítulo. Há também um seletor que permanece no modo foco e no celular.
- **Modo apresentação:** oculta o roteiro lateral, amplia código e visualizações.
- **Teclado:** setas esquerda/direita (quando o foco não está em um botão ou seletor); espaço para tocar/pausar; Esc sai do modo foco e pausa.
- As barras inferiores permitem saltar diretamente para uma etapa.

A linha do C é destacada em sincronização com o quadro atual. Nas cópias, o registro se move visualmente entre células; a quantidade lógica é atualizada em etapa separada. O vetor tem 100 posições, mas a visualização resume 0–5 e 99.

## Roteiro
1. Arquitetura modular
2. Header guards e MAX
3. Struct Veiculo (cinco atributos, um de cada vez)
4. Struct Lista e memória
5. cria_lista()
6. libera_lista()
7. tamanho_lista()
8. lista_vazia()
9. lista_cheia()
10. Inserção no início
11. Inserção no meio
12. Inserção no final
13. Remoção no início
14. Remoção no meio
15. Remoção no final
16. Validações de limites
17. busca_por_veiculo()
18. imprime_lista()
19. relatorio_frota_economica()
20. main() e switch/case
21. Leitura e validações
22. Alteração de situação
23. Defesa / código completo

Os exemplos de frota são fictícios. O código de referência C usa retorno 0 para NULL nas funções lista_vazia e lista_cheia; tamanho_lista e busca retornam -1. Essa decisão difere do material da aula e é mantida explicitamente na apresentação.

## Arquivos
- c/ListaVeiculo.h, c/ListaVeiculo.c, c/main.c: código C exigido, importado como texto pelo Vite.
- src/lessons.js: dados e quadros predefinidos, não um sistema de gestão.
- src/App.jsx: capa, controles, apresentação e visualizações.
- src/style.css: layout responsivo e animações CSS.
- src/lessons.test.js: verifica os exemplos e referências às linhas C.
- public/capa-frota.png: arte original fornecida para a capa.
- .github/workflows/deploy.yml: ação para publicar o site.

## GitHub Pages
Crie um repositório vazio FrotaFacil (sem dados pessoais ou matrículas). Dentro da pasta:
```bash
git init
git add .
git commit -m "Apresentacao animada FrotaFacil Grupo 5"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/FrotaFacil.git
git push -u origin main
```
Em Settings > Pages, escolha GitHub Actions como fonte. Na aba Actions, execute novamente o workflow caso necessário após configurar Pages. O link aparece na configuração de Pages após a publicação.

## Conferir o código C fora do site (opcional para a defesa)
```bash
gcc -std=c11 -Wall -Wextra -Wpedantic c/main.c c/ListaVeiculo.c -o frota
```
Execute ./frota no Linux/macOS, ou compile com -o frota.exe e execute .\frota.exe no Windows. Isso não faz parte do funcionamento da apresentação web.

## Testes e compilação do site
```bash
npm test
npm run build
npm run preview
```

O roteiro final divide a defesa em quatro partes. Revise os exemplos e o conteúdo com cada integrante antes da apresentação. Substitua os arquivos C apenas se o grupo revisar as explicações e os quadros correspondentes.
