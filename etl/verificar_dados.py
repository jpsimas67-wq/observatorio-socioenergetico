
# Dados básicos do Censo 2022 - IBGE

bairros = {
    "Beiru / Tancredo Neves": {
        "populacao": 38329,
        "domicilios": 19870,
        "domicilios_ocupados": 15458,
        "media_moradores": 2.5
    },
    "Pernambues": {
        "populacao": 52564,
        "domicilios": 27278,
        "domicilios_ocupados": 21568,
        "media_moradores": 2.4
    }
}

print("RELATORIO DE DADOS - IBGE CENSO 2022")
print("-" * 45)

for bairro, dados in bairros.items():
    print(f"\nBairro: {bairro}")
    for indicador, valor in dados.items():
        print(f"{indicador}: {valor}")

    if dados["populacao"] > 0 and dados["domicilios"] > 0:
        print("Validacao: dados basicos preenchidos.")
    else:
        print("Validacao: verificar dados ausentes.")