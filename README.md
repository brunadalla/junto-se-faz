# Entre Páginas — Livraria de Teatro

Loja demonstrativa de livros de teatro para o desafio de Front-end Júnior. O objetivo é apresentar um acervo responsivo e exercitar o fluxo de checkout, validações e estados de pagamento sem processar transações reais.

[Abrir demonstração na Vercel](https://junto-se-faz.vercel.app)

<img width="1265" height="858" alt="image" src="https://github.com/user-attachments/assets/d4b8189a-93e0-434d-9a2e-2647df702f84" />

## Tecnologias e arquitetura

- React 19, TypeScript e Vite.
- Chakra UI para os componentes e estilos responsivos.
- React Hook Form e Zod para formulário e validação.
- Componentes separados para catálogo, checkout, formulário e retorno do pagamento.
- `services/mockPayments.ts` concentra o mock; `hooks/usePayment.ts` controla carregamento, erros e resultado.

## Executar localmente

Requisitos: Node.js compatível com Vite 8 e npm.

1. Instale as dependências: `npm install`.
2. Copie `.env.example` para `.env` (no PowerShell: `Copy-Item .env.example .env`).
3. Mantenha `VITE_USE_MOCK=true` para a demonstração segura sem rede.
4. Inicie: `npm run dev`.

O Vite precisa ser reiniciado depois de alterar variáveis de ambiente.

### Variáveis de ambiente

| Variável        | Uso                                                 | Valor padrão |
| --------------- | --------------------------------------------------- | ------------ |
| `VITE_USE_MOCK` | `true` usa o mock local; `false` chama o gateway. | `true`       |
| `VITE_GATEWAY_URL` | Base REST opcional do gateway. | URL pública |
| `VITE_GATEWAY_TOKEN` | Token Bearer opcional para staging. | vazio |

O `.env.example` não contém credenciais. Com `VITE_USE_MOCK=false`, a aplicação envia `POST /pix` ao gateway; ações pendentes são enviadas aos endpoints `/approve`, `/decline` e `/cancel`. Não coloque tokens privados no navegador.

## Gateway e fluxo de pagamento

Gateway avaliado: JuntosSeFaz Gateway STAGING. A aplicação usa a REST API oficialmente publicada em `https://www.juntosefaz.com.br/gateway/api/v1`. Como a documentação exige Bearer, mantenha o token privado em um ambiente seguro e use o mock para demonstração local. Se a gateway não fornecer uma chave pública de staging adequada, não atribua credenciais privadas ao bundle do front-end.

O mock demonstra o checkout localmente: aguarda o estado pendente e permite exibir cenários de sucesso, recusa, cancelamento e falha. O resultado de sucesso é nomeado `demo_success`, não `approved`; nenhuma transação é enviada ou aprovada. O QR e o código Pix são fictícios e não pagáveis. Portanto, o mock não deve ser apresentado como integração real da gateway.

Referências: [teste técnico](https://www.juntosefaz.com.br/testevagafrontend), [documentação do gateway](https://www.juntosefaz.com.br/gateway/docs) e [conta de staging](https://www.juntosefaz.com.br/gateway/conta).

Não há back-end, banco de dados ou Swagger neste projeto; esses itens não se aplicam ao escopo exclusivamente front-end.

> Caso haja qualquer cobrança por parte da PagSmile ou do JuntosSeFaz, essa informação deverá ser comunicada no momento do envio do teste, e o valor cobrado será reembolsado integralmente.

## Testes e qualidade

- `npm test`: testes unitários e de UI para validação do checkout, interação do estado de pagamento e fluxo completo com mock.
- `npm run lint`: ESLint.
- `npm run build`: checagem de tipos e build de produção.

## Acessibilidade e responsividade

A interface usa layout responsivo para celular e desktop, elementos semânticos, labels nos campos, feedbacks com anúncio de status e controles acionáveis por teclado. O catálogo pode ser navegado por rolagem horizontal e controles com nomes acessíveis.

## Deploy de demonstração

O repositório inclui `netlify.toml` com build estático (`npm run build` → `dist`) e fallback de SPA. Para publicar, importe o repositório no Netlify sem configurar tokens ou variáveis secretas; o modo mock é o padrão. O endereço público depende da conta de hospedagem e deve ser incluído no e-mail de entrega depois da publicação.

## Uso de inteligência artificial

Usei o GitHub Copilot como apoio para:

- elaborar mensagens de validação dos campos e feedbacks dos estados do checkout;
- elaborar commits semânticos;
- construir os itens e cenários mockados de pagamento;
- investigar problemas e limitações da integração com o gateway;
- criar e revisar este README;
- ajudar na indentação/formatação e localizar referências dos itens do desafio;
- sugerir quais testes automatizados seriam úteis para validar as regras e o fluxo.

Revisei as sugestões e validei o projeto com `npm test`, `npm run lint` e `npm run build`. As decisões finais e o entendimento do código são de minha responsabilidade.

## Referências visuais

Usei layouts e referências visuais encontrados no Dribbble como inspiração para a composição e a direção visual da interface. A implementação foi adaptada ao projeto, sem incorporar código desses exemplos.

## Entrega

Enviar o link do repositório GitHub e identificar o gateway e o recurso client-side utilizado. Nesta versão não há integração real/client-side ativa; a demonstração usa mock porque a documentação consultada não declara um fluxo público para navegador.
