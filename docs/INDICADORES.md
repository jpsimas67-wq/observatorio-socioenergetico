# Catálogo de Indicadores Socioenergéticos

## 1. Objetivo

Identificar indicadores públicos que permitam caracterizar e comparar os territórios de Beiru/Tancredo Neves e Pernambués, em Salvador - BA.

## 2. Fontes oficiais

- IBGE: Censo Demográfico 2022.
- IPEA: Atlas da Vulnerabilidade Social.
- EPE: Anuário Estatístico de Energia Elétrica.

## 3. Indicadores candidatos

| Nº | Indicador | Fonte | Escala prevista |
|---|---|---|---|
| 1 | População residente | IBGE | Bairro/setor censitário |
| 2 | Número de domicílios ocupados | IBGE | Bairro/setor censitário |
| 3 | Média de moradores por domicílio | IBGE | Bairro/setor censitário |
| 4 | Rendimento do responsável pelo domicílio | IBGE | Bairro/setor censitário |
| 5 | Forma de abastecimento de água | IBGE | Bairro/setor censitário |
| 6 | Tipo de esgotamento sanitário | IBGE | Bairro/setor censitário |
| 7 | Destino do lixo domiciliar | IBGE | Bairro/setor censitário |
| 8 | Existência de banheiro de uso exclusivo | IBGE | Bairro/setor censitário |
| 9 | Existência de iluminação pública no entorno | IBGE | A verificar no dicionário |
| 10 | Existência de calçadas no entorno | IBGE | A verificar no dicionário |
| 11 | Índice de Vulnerabilidade Social (IVS) | IPEA | UDH/região metropolitana ou município |
| 12 | Consumo residencial de energia elétrica | EPE | Bahia/UF |
| 13 | Número de consumidores de energia elétrica | EPE | Bahia/UF |

## 4. Cuidados com a interpretação

- Os indicadores são candidatos e ainda precisam ser validados nos arquivos oficiais.
- Os dados do IBGE devem ser conferidos quanto à disponibilidade e compatibilidade dos limites territoriais dos bairros.
- Os dados do IPEA podem utilizar períodos e unidades territoriais diferentes dos dados do Censo 2022.
- Os dados da EPE em escala estadual não representam diretamente o consumo de cada bairro.
- Iluminação pública não representa a qualidade ou continuidade do fornecimento residencial de energia.
- Renda baixa, isoladamente, não comprova pobreza energética.

## 5. Fontes para consulta

### IBGE
https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html

### IPEA
https://ivs.ipea.gov.br/

### EPE
https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/anuario-estatistico-de-energia-eletrica

## 6. Situação da pesquisa

Pesquisa inicial realizada. A próxima etapa será baixar os arquivos oficiais, conferir os dicionários de dados e validar os indicadores antes de selecioná-los para o banco de dados.

## 7. Primeira verificação das fontes oficiais

### IBGE — Censo Demográfico 2022

Foram identificados arquivos oficiais de agregados por bairros e por setores censitários, além de arquivos específicos sobre características urbanísticas do entorno dos domicílios.

A disponibilidade desses arquivos permite investigar a comparação territorial entre Beiru/Tancredo Neves e Pernambués.

Fonte:
https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html

### IPEA — Atlas da Vulnerabilidade Social

Foi identificada publicação com dados da Região Metropolitana de Salvador para os anos de 2000 e 2010, utilizando Unidades de Desenvolvimento Humano (UDHs).

A compatibilidade dessas unidades com os bairros estudados ainda precisa ser verificada.

Fonte:
https://ivs.ipea.gov.br/

### EPE — Anuário Estatístico de Energia Elétrica

Foram identificados dados de consumo de energia elétrica e número de consumidores por unidades federativas, regiões e outros recortes.

Os dados estaduais da Bahia serão utilizados apenas como contextualização energética, não como valores específicos dos bairros.

Fonte:
https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/anuario-estatistico-de-energia-eletrica

### Situação da validação

A primeira consulta às fontes oficiais foi realizada. Ainda precisamos baixar os arquivos, conferir os dicionários e verificar os nomes e limites territoriais dos bairros antes de confirmar os indicadores.

## 8. Dados encontrados no IBGE — Censo 2022

Arquivo: Agregados_por_bairros_basico_BR_20260520.zip

Fonte: IBGE — Censo Demográfico 2022
Escala: bairros
Município: Salvador — BA

| Variável | Descrição |
|---|---|
| V0001 | Total de pessoas |
| V0002 | Total de domicílios |
| V0003 | Total de domicílios particulares |
| V0004 | Total de domicílios coletivos |
| V0005 | Média de moradores em domicílios particulares ocupados |
| V0006 | Percentual de domicílios particulares ocupados imputados |
| V0007 | Total de domicílios particulares ocupados |
| V0008 | Total de domicílios de uso ocasional |
| V0009 | Total de domicílios particulares permanentes vagos |

### Valores encontrados

| Indicador | Beiru / Tancredo Neves | Pernambués |
|---|---:|---:|
| Total de pessoas | 38.329 | 52.564 |
| Total de domicílios | 19.870 | 27.278 |
| Domicílios particulares | 19.866 | 27.274 |
| Domicílios coletivos | 4 | 4 |
| Média de moradores | 2,5 | 2,4 |
| Percentual de domicílios imputados | 0,0231 | 0,0418 |
| Domicílios particulares ocupados | 15.458 | 21.568 |
| Domicílios de uso ocasional | 1.119 | 823 |
| Domicílios particulares permanentes vagos | 3.289 | 4.883 |

## 9. Segunda coleta de dados do IBGE

Arquivo: Agregados_por_bairros_caracteristicas_domicilio1_BR_20261021

Fonte: IBGE — Censo Demográfico 2022
Escala: bairros
Município: Salvador — BA

Foram localizados dados para os dois bairros estudados:

| Bairro | Código do bairro | V00001 |
|---|---:|---:|
| Beiru / Tancredo Neves | 2927408018 | 15454 |
| Pernambués | 2927408117 | 21561 |

Observação: os dados brutos foram localizados e coletados. As descrições das variáveis V00001 a V00089 ainda precisam ser conferidas no dicionário específico desse arquivo. Portanto, os valores não devem ser interpretados como indicadores definitivos antes dessa validação.
