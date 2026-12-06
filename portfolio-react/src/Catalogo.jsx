import { useEffect, useState } from 'react';
import API from './api.js';

function Catalogo() {
    const [tecnologias, setTecnologias] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function buscarTecnologias() {
            try {
                const resposta = await fetch(API + '/api/tecnologias');

                if (!resposta.ok) {
                    throw new Error('Erro HTTP ' + resposta.status);
                }

                const dados = await resposta.json();
                setTecnologias(dados);
            } catch {
                try {
                    const respostaLocal = await fetch(
                        import.meta.env.BASE_URL + 'tecnologias.json'
                    );

                    if (!respostaLocal.ok) {
                        throw new Error('Não foi possível carregar a cópia local.');
                    }

                    const dadosLocais = await respostaLocal.json();
                    setTecnologias(dadosLocais);
                    setErro('A API está indisponível. Exibindo uma cópia local das tecnologias.');
                } catch {
                    setErro('Não foi possível carregar as tecnologias.');
                }
            } finally {
                setCarregando(false);
            }
        }

        buscarTecnologias();
    }, []);

    return (
        <section className="catalogo">
            <h2>Catálogo de tecnologias</h2>

            {carregando && <p>Carregando tecnologias...</p>}

            {erro && <p className="erro">{erro}</p>}

            {!carregando && !erro && tecnologias.length === 0 && (
                <p>Nenhuma tecnologia cadastrada ainda.</p>
            )}

            {!carregando && tecnologias.length > 0 && (
                <ul>
                    {tecnologias.map((tecnologia) => (
                        <li key={tecnologia.id}>
                            {tecnologia.nome} · {tecnologia.categoria}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default Catalogo;