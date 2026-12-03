
CREATE TABLE bairros (
    id SERIAL PRIMARY KEY,
    codigo_ibge VARCHAR(20) UNIQUE NOT NULL,
    nome VARCHAR(150) NOT NULL,
    populacao INTEGER,
    total_domicilios INTEGER,
    domicilios_ocupados INTEGER,
    media_moradores NUMERIC(5,2),
    ano_referencia INTEGER DEFAULT 2022
);

CREATE TABLE indicadores (
    id SERIAL PRIMARY KEY,
    bairro_id INTEGER REFERENCES bairros(id),
    nome VARCHAR(150) NOT NULL,
    valor NUMERIC(15,2),
    unidade VARCHAR(50),
    fonte VARCHAR(150),
    ano_referencia INTEGER,
    tipo_dado VARCHAR(30),
    observacao TEXT
);
