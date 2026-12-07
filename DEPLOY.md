# Publicação
1. Instale Node.js e execute npm install.
2. Execute npx wrangler login.
3. Execute npx wrangler d1 create garimpo-catalogo e substitua SUBSTITUA_PELO_ID_D1 em wrangler.toml pelo ID do banco.
4. Execute npx wrangler d1 execute garimpo-catalogo --remote --file=schema.sql.
5. Execute npx wrangler secret put ADMIN_TOKEN e informe um token aleatório forte, nunca versionado.
6. Execute npm run deploy.
7. Abra a URL workers.dev retornada. A administração fica em /admin.html.

## Automação
O cron roda às 08h de Brasília. Configure FEED_URL e, se necessário, FEED_TOKEN como secrets do Worker, apenas para um feed HTTPS autorizado. O feed aceita até 100 registros por execução, com id, store, title, category, price, old_price, image, link, sales, sales_period e active. O link deve ser o link oficial de afiliado. Sem feed, a execução é registrada como ignorada. Integrações diretas com marketplaces ainda não estão implementadas. O catálogo inicia vazio. A aba Novidades ordena por data de atualização, não lançamento do produto. A classificação por vendas utiliza os números informados, que podem ter períodos distintos. Ofertas automáticas não atualizadas por dois dias deixam de aparecer. Produtos manuais exigem revisão periódica.

Não publique credenciais. Confirme regras de preços, imagens e links de cada programa de afiliados antes de importar ofertas.
