import { Link } from 'react-router-dom';

function NaoEncontrada() {
    return (
        <section>
            <h1>Não foi possível encontrar a página</h1>
            <p>Este endereço não existe.</p>
            <Link to="/">Voltar para o início</Link>
        </section>
    );
}

export default NaoEncontrada;
