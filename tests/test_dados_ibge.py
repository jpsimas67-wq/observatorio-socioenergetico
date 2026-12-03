import unittest
import pandas as pd
from pathlib import Path

class TestDadosIBGE(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        arquivo = Path("dados/ibge/bairros_selecionados.csv")
        cls.df = pd.read_csv(arquivo, encoding="utf-8-sig")

    def test_colunas_obrigatorias(self):
        colunas = ["NM_BAIRRO", "v0001", "v0002", "v0003"]
        for coluna in colunas:
            self.assertIn(coluna, self.df.columns)

    def test_bairros_selecionados(self):
        bairros = self.df["NM_BAIRRO"].tolist()
        self.assertIn("Beiru / Tancredo Neves", bairros)
        self.assertIn("Pernambués", bairros)

    def test_populacao_e_domicilios_positivos(self):
        self.assertTrue((self.df["v0001"] > 0).all())
        self.assertTrue((self.df["v0002"] > 0).all())

    def test_dados_obrigatorios_preenchidos(self):
        colunas = ["NM_BAIRRO", "v0001", "v0002", "v0003"]
        self.assertFalse(self.df[colunas].isnull().any().any())

if __name__ == "__main__":
    unittest.main()
