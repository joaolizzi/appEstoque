# appEstoque — API de controle de estoque

Backend em NestJS + Prisma + PostgreSQL. Atividades 01 e 02 do 4º bimestre: módulos de **Produtos** e **Movimentações**.

## Como rodar

```bash
docker compose up -d                 # sobe o PostgreSQL
cd backend
cp .env.example .env                 # cria o .env (ajuste se precisar)
npm install
npx prisma migrate deploy            # cria as tabelas
npx prisma db seed                   # Refrigerante 2L, Detergente, categorias e usuário
npm run start:dev
```

Documentação (Swagger): http://localhost:3000/docs

## Rotas implementadas

| Método | Rota | O que faz | Erros |
|---|---|---|---|
| GET | `/produtos` | Lista produtos por nome, com a categoria | — |
| GET | `/produtos/:id` | Um produto com a categoria | 404 não existe · 400 id não numérico |
| POST | `/produtos` | Cadastra `{ nome, preco, quantidade, categoriaId }` | 400 validação · 404 categoria inexistente |
| DELETE | `/produtos/:id` | Remove um produto | 404 não existe · 409 já tem movimentações |
| GET | `/movimentacoes` | Histórico, da mais recente para a mais antiga, com produto e categoria | — |
| POST | `/movimentacoes` | Registra `{ produtoId, tipo, quantidade }` e atualiza o estoque | 400 validação · 400 estoque insuficiente · 404 produto inexistente |

A movimentação e a atualização do estoque rodam dentro de um `prisma.$transaction`: se uma falhar, nenhuma fica gravada.

## Prints

### Produtos

**GET /produtos**

![GET /produtos](prints/produtos-listar.png)

**GET /produtos/:id**

![GET /produtos/:id](prints/produtos-buscar.png)

**POST /produtos — 201**

![POST /produtos](prints/produtos-criar.png)

**DELETE /produtos/:id — 200**

![DELETE /produtos/:id](prints/produtos-remover.png)

**Erro: POST /produtos com categoriaId 999 — 404**

![Erro 404 categoria](prints/produtos-erro-categoria.png)

**Erro: DELETE /produtos/:id com movimentações — 409**

![Erro 409](prints/produtos-erro-409.png)

### Movimentações

**GET /movimentacoes**

![GET /movimentacoes](prints/movimentacoes-listar.png)

**POST /movimentacoes — 201**

![POST /movimentacoes](prints/movimentacoes-criar.png)

**Erro: saída maior que o estoque — 400**

![Erro estoque insuficiente](prints/movimentacoes-erro-estoque.png)
