import styles from './CardLivro.module.css';

function CardLivro({ livro }) {
    return (
        <div className={styles.card}>
            <h3>{livro.titulo}</h3>

            <p>
                <strong>Autor:</strong> {livro.autor}
            </p>

            <p>
                <strong>Gênero:</strong> {livro.genero}
            </p>

            <p>
                <strong>Ano:</strong> {livro.ano}
            </p>
        </div>
    );
}

export default CardLivro;
