
import pandas as pd
from pathlib import Path

# Caminhos dos arquivos
arquivo = Path("dados/ibge/bairros_selecionados.csv")
relatorio = Path("dados/ibge/relatorio_qualidade.csv")

# Verificar se o arquivo existe
if not arquivo.exists():
    raise FileNotFoundError(f"Arquivo não encontrado: {arquivo}")

# Ler os dados
df = pd.read_csv(arquivo, encoding="utf-8-sig")

print("\n=== RELATÓRIO DE QUALIDADE DOS DADOS ===")

# Colunas obrigatórias
colunas = ["NM_BAIRRO", "v0001", "v0002", "v0003"]

for coluna in colunas:
    if coluna not in df.columns:
        raise ValueError(f"Coluna obrigatória ausente: {coluna}")

# Verificar valores ausentes
ausentes = df[colunas].isnull().sum()

# Verificar duplicidades
duplicados = df.duplicated(subset=["NM_BAIRRO"]).sum()

# Converter indicadores para números
for coluna in ["v0001", "v0002", "v0003"]:
    df[coluna] = pd.to_numeric(df[coluna], errors="coerce")

# Verificar valores inválidos
invalidos = {}

for coluna in ["v0001", "v0002", "v0003"]:
    invalidos[coluna] = int((df[coluna].isnull() | (df[coluna] <= 0)).sum())

# Verificar bairros esperados
bairros_esperados = [
    "Beiru / Tancredo Neves",
    "Pernambués"
]

bairros_encontrados = df["NM_BAIRRO"].tolist()

for bairro in bairros_esperados:
    print(f"{bairro}: {'Encontrado' if bairro in bairros_encontrados else 'Não encontrado'}")

# Montar relatório
dados_relatorio = []

for coluna in colunas:
    dados_relatorio.append({
        "verificacao": f"Valores ausentes - {coluna}",
        "quantidade": int(ausentes[coluna])
    })

dados_relatorio.append({
    "verificacao": "Bairros duplicados",
    "quantidade": int(duplicados)
})

for coluna, quantidade in invalidos.items():
    dados_relatorio.append({
        "verificacao": f"Valores inválidos - {coluna}",
        "quantidade": quantidade
    })

relatorio_df = pd.DataFrame(dados_relatorio)
relatorio_df.to_csv(relatorio, index=False, encoding="utf-8-sig")

# Exibir resultados
print("\nVERIFICAÇÃO DE VALORES AUSENTES")
print(ausentes)

print("\nBairros duplicados:", duplicados)

print("\nVALORES INVÁLIDOS")
print(invalidos)

print("\nRELATÓRIO SALVO EM:", relatorio)

# Resultado geral
if ausentes.sum() == 0 and duplicados == 0 and sum(invalidos.values()) == 0:
    print("\nRESULTADO: Dados aprovados nas verificações básicas.")
else:
    print("\nRESULTADO: Foram encontrados problemas que precisam ser analisados.")
