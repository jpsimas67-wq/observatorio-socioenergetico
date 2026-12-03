import pandas as pd

# Ler os dados selecionados do IBGE
arquivo = "dados/ibge/bairros_selecionados.csv"
df = pd.read_csv(arquivo, encoding="utf-8-sig")

print("\nVERIFICAÇÃO DE DADOS AUSENTES")
print(df.isnull().sum())

# Salvar relatório de qualidade
df.isnull().sum().to_csv(
    "dados/ibge/relatorio_qualidade.csv",
    header=["valores_ausentes"]
)

print("\nRelatório de qualidade salvo com sucesso!")

print("RELATÓRIO DE VALIDAÇÃO - IBGE")
print("-" * 40)

# Verificar os dados dos bairros
for _, bairro in df.iterrows():
    print(f"\nBairro: {bairro['NM_BAIRRO']}")
    print(f"População: {bairro['v0001']}")
    print(f"Domicílios: {bairro['v0002']}")
    print(f"Domicílios particulares: {bairro['v0003']}")

    if bairro["v0001"] > 0 and bairro["v0002"] > 0:
        print("Validação: dados preenchidos.")
    else:
        print("Validação: verificar dados.")