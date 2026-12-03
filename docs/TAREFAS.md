# Checklist de Desenvolvimento

## Etapa 1 — Planejamento
- [x] Criar estrutura inicial do projeto
- [x] Criar README
- [x] Criar documento de planejamento
- [x] Criar repositório no GitHub
- [ ] Organizar o backlog da equipe

## Etapa 2 — Pesquisa de dados
- [x] Criar catálogo inicial com 13 indicadores candidatos
- [x] Localizar dados básicos do IBGE para os dois bairros
- [x] Coletar dados do arquivo de características dos domicílios
- [ ] Conferir as descrições das variáveis coletadas
- [ ] Pesquisar e validar indicadores do IPEA
- [ ] Pesquisar e validar dados da EPE
- [ ] Verificar anos e escalas geográficas
- [ ] Finalizar a seleção dos indicadores

## Etapa 3 — ETL
- [x] Preparar ambiente Python
- [x] Obter os dados do IBGE
- [ ] Limpar e padronizar completamente os dados
- [ ] Tratar valores ausentes
- [x] Realizar validações básicas dos dados
- [x] Gerar relatório inicial de qualidade

## Etapa 4 — Banco de dados
- [x] Criar projeto Supabase
- [x] Planejar tabelas
- [x] Criar tabelas no PostgreSQL
- [x] Importar os dados tratados
- [x] Configurar segurança e permissões
- [x] Testar consultas e integração com o frontend

## Etapa 5 — Frontend
- [x] Configurar React e Vite
- [x] Criar layout do dashboard
- [x] Desenvolver as telas obrigatórias

## Etapa 6 — Gráficos e mapas
- [x] Integrar Recharts
- [x] Integrar Leaflet
- [x] Desenvolver pelo menos 6 visualizações

## Etapa 7 — Deploy
- [x] Preparar aplicação para publicação
- [x] Publicar na Vercel
- [x] Testar aplicação publicada

## Etapa 8 — Finalização
- [ ] Elaborar e revisar a análise dos resultados
- [ ] Revisar documentação e metodologia
- [x] Preparar apresentação

## Status geral

O projeto possui estrutura, documentação inicial, dados do IBGE para os dois bairros, banco de dados Supabase integrado ao frontend, dashboard com gráficos e mapa, telas obrigatórias implementadas e aplicação publicada na Vercel.

Foram criados e executados testes automatizados básicos para verificar os dados selecionados.

Ainda são necessárias a validação das variáveis coletadas, a complementação dos indicadores socioenergéticos, a melhoria do processo de ETL e a revisão final da documentação e análise dos resultados.
