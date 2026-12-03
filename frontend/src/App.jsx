import './App.css';
import Mapa from './Mapa';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const graficos = [
  { titulo: 'População total', chave: 'populacao' },
  { titulo: 'Total de domicílios', chave: 'domicilios' },
  { titulo: 'Domicílios particulares', chave: 'particulares' },
  { titulo: 'Domicílios ocupados', chave: 'ocupados' },
];

function Grafico({ titulo, chave, dados }) {
  return (
    <section className="grafico">
      <h3>{titulo}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={dados}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="bairro" tick={{ fontSize: 11 }} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={chave} name={titulo} fill="#168b78" />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}

function App() {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscarBairros() {
      const { data, error } = await supabase
        .from('bairros')
        .select('*')
        .order('id');

      if (error) {
        console.error('Erro ao buscar bairros:', error);
        setErro(`Erro do Supabase: ${error.message}`);
      } else {
        const bairrosFormatados = data.map((item) => ({
          bairro: item.nome,
          populacao: Number(item.populacao) || 0,
          domicilios: Number(item.total_domicilios) || 0,
          particulares: Number(item.total_domicilios) || 0,
          ocupados: Number(item.domicilios_ocupados) || 0,
          moradores: Number(item.media_moradores) || 0,
        }));

        setDados(bairrosFormatados);
      }

      setCarregando(false);
    }

    buscarBairros();
  }, []);

  const dadosComDerivados = dados.map((item) => ({
    ...item,
    naoOcupados: Math.max(0, item.particulares - item.ocupados),
  }));

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Observatório</h2>
        <p>Socioenergético</p>

        <nav>
          <a href="#inicio">Visão geral</a>
          <a href="#comparacao">Comparação territorial</a>
          <a href="#mapa">Mapa de vulnerabilidade</a>
          <a href="#energia">Análise energética</a>
          <a href="#metodologia">Metodologia e fontes</a>
        </nav>
      </aside>

      <main className="conteudo" id="inicio">
        <header>
          <div>
            <h1>Observatório de Vulnerabilidade Socioenergética</h1>
            <p>Uma análise territorial dos bairros de Salvador - BA</p>
          </div>
          <span className="fonte">IBGE • Censo 2022</span>
        </header>

        <section className="introducao">
          <h2>Visão geral</h2>
          <p>
            Comparação de indicadores demográficos e domiciliares
            entre Beiru / Tancredo Neves e Pernambués.
          </p>
        </section>

        {carregando && (
          <p>Carregando dados dos bairros...</p>
        )}

        {erro && (
          <p role="alert">{erro}</p>
        )}

        {!carregando && !erro && dados.length === 0 && (
          <p>Nenhum bairro encontrado no banco de dados.</p>
        )}

        {!carregando && !erro && dados.length > 0 && (
          <>
            <section className="indicadores">
              {dados.map((item) => (
                <article className="card-indicador" key={item.bairro}>
                  <span>População de {item.bairro}</span>
                  <strong>
                    {item.populacao.toLocaleString('pt-BR')}
                  </strong>
                </article>
              ))}

              {dados.map((item) => (
                <article className="card-indicador" key={`${item.bairro}-domicilios`}>
                  <span>Domicílios ocupados em {item.bairro}</span>
                  <strong>
                    {item.ocupados.toLocaleString('pt-BR')}
                  </strong>
                </article>
              ))}
            </section>

            <section id="comparacao">
              <h2>Comparação territorial</h2>

              <div className="grade-graficos">
                {graficos.map((grafico) => (
                  <Grafico
                    key={grafico.chave}
                    titulo={grafico.titulo}
                    chave={grafico.chave}
                    dados={dados}
                  />
                ))}
              </div>
            </section>

            <section className="grade-graficos">
              <div className="grafico">
                <h3>Média de moradores por domicílio</h3>

                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dados}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bairro" tick={{ fontSize: 11 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="moradores"
                      name="Moradores"
                      fill="#3976b9"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grafico">
                <h3>Domicílios particulares não ocupados</h3>

                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dadosComDerivados}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bairro" tick={{ fontSize: 11 }} />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="naoOcupados"
                      name="Não ocupados (estimativa)"
                      fill="#d49a38"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </>
        )}

        <section id="mapa" className="informacao">
          <h2>Mapa de vulnerabilidade</h2>
          <p>Localização aproximada dos bairros analisados.</p>
          <Mapa />
        </section>

        <section id="energia" className="informacao">
          <h2>Análise energética</h2>

          <p>
            A análise energética busca compreender fatores que podem
            contribuir para a vulnerabilidade socioenergética nos bairros.
          </p>

          <div className="indicadores">
            <article className="card-indicador">
              <span>Consumo residencial de energia</span>
              <strong>Em levantamento</strong>
            </article>

            <article className="card-indicador">
              <span>Número de consumidores</span>
              <strong>Em levantamento</strong>
            </article>

            <article className="card-indicador">
              <span>Fonte de referência</span>
              <strong>EPE</strong>
            </article>

            <article className="card-indicador">
              <span>Escala dos dados</span>
              <strong>A validar</strong>
            </article>
          </div>

          <p>
            <strong>Limitação:</strong> os dados energéticos ainda precisam
            ser pesquisados e validados. Informações estaduais ou regionais
            não serão apresentadas como se fossem específicas dos bairros.
          </p>
        </section>

        <section id="metodologia" className="informacao">
          <h2>Metodologia e fontes</h2>

          <h3>Metodologia</h3>
          <p>
            O projeto compara indicadores demográficos e domiciliares
            de Beiru / Tancredo Neves e Pernambués, em Salvador - BA.
          </p>

          <p>
            Os dados são organizados e verificados por meio de um processo
            de ETL (extração, transformação e carga).
          </p>

          <h3>Fontes de dados</h3>
          <ul>
            <li>IBGE — Censo Demográfico 2022.</li>
            <li>IPEA — Atlas da Vulnerabilidade Social.</li>
            <li>EPE — Anuário Estatístico de Energia Elétrica.</li>
          </ul>

          <h3>Limitações</h3>
          <p>
            Nem todos os indicadores possuem dados disponíveis na escala
            dos bairros. Dados estaduais ou regionais são utilizados apenas
            como contexto, nunca como valores específicos dos bairros.
          </p>

          <p>
            Indicadores demográficos e domiciliares, isoladamente,
            não comprovam a existência de pobreza energética.
          </p>
        </section>

        <footer>
          Observatório de Vulnerabilidade Socioenergética • Salvador - BA
        </footer>
      </main>
    </div>
  );
}

export default App;
