import { useEffect, useState } from 'react';
import styles from './Biblioteca.module.css';
import { supabase } from '../../services/supabase.js';
import CardLivro from '../../components/CardLivro/CardLivro';

function Biblioteca() {
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [genero, setGenero] = useState('');
    const [ano, setAno] = useState('');

    const [livros, setLivros] = useState([]);

    async function buscarLivros() {
        const { data, error } = await supabase
            .from('livros')
            .select('*')
            .order('id', { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        setLivros(data);
    }

    async function cadastrarLivro(e) {
        e.preventDefault();

        if (!titulo || !autor || !genero || !ano) {
            alert('Preencha todos os campos!');
            return;
        }

        const { error } = await supabase.from('livros').insert([
            {
                titulo,
                autor,
                genero,
                ano: Number(ano),
            },
        ]);

        if (error) {
            console.error(error);
            alert('Erro ao cadastrar livro.');
            return;
        }

        setTitulo('');
        setAutor('');
        setGenero('');
        setAno('');

        buscarLivros();
    }


  useEffect(() => {
      const carregarLivros = async () => {
          await buscarLivros();
      };

      carregarLivros();
  }, []);

    return (
        <div className={styles.container}>
            <h1 className={styles.titulo}>📚 Biblioteca Virtual</h1>

            <form className={styles.formulario} onSubmit={cadastrarLivro}>
                <input
                    type="text"
                    placeholder="Título do Livro"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Autor"
                    value={autor}
                    onChange={(e) => setAutor(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Gênero"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Ano"
                    value={ano}
                    onChange={(e) => setAno(e.target.value)}
                />

                <button type="submit">Adicionar Livro</button>
            </form>

            <div className={styles.gridLivros}>
                {livros.map((livro) => (
                    <CardLivro key={livro.id} livro={livro} />
                ))}
            </div>
        </div>
    );
}

export default Biblioteca;
