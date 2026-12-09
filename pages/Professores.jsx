import './Professores.css'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'

function Professores() {
    
    const [professores, setProfessores] = useState([])
    const [carregando, setCarregando] = useState(true)

    const navegar = useNavigate()

    function NovoProfessorPage() {
        navegar('/NovoProfessor')
    }

    function EditarProfessorPage(id) {
        navegar(`/EditarProfessor/${id}`)
    }

    async function ExcluirProfessor(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o professor?')

        if (!confirmar) {
            // Selecionou não
            return
        }

        const { error } = await supabase
            .from('professores')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir professor: ' + error.message)
        } else {
            alert('Professor excluído com sucesso!')

            // Atualiza a lista de professores
            setProfessores(professores.filter(professor => professor.id !== id))
        }
    }

    useEffect(() => {

        async function buscarProfessores() {
            const { data, error } = await supabase
            .from('professores')
            .select('*')
            .order('nome')

            if (error) {
                alert('Erro ao consultar professores: ' + error.message)
            } else {
                setProfessores(data)
            }

            setCarregando(false)
        }
        buscarProfessores()
    }, [])

    return (
    <>
        <PaginaLayout>


            <div className="pagina-professores">
                    <div className="cabecalho-professores">
                            <h1>Professores cadastrados</h1>

                            <button className="botao-novo-professor" onClick={NovoProfessorPage}>
                                Novo professor
                            </button>
                    </div>

                    <table className="tabela-professores">
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>E-mail</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                                <tbody>

                                    {carregando? (
                                        <tr>
                                            <td colspan="3">
                                                Carregando professores...
                                            </td>
                                        </tr>
                                    ): professores.length === 0? (
                                        <tr>
                                            <td colspan="3">
                                                Nenhum professor cadastrado
                                            </td>
                                        </tr>
                                    ) : (
                                        professores.map((professor) => (
                                            <tr key={professor.id}>
                                                <td>{professor.nome}</td>
                                                <td>{professor.email}</td>
                                                <td>
                                                <button className="botao-acao" onClick={() => EditarProfessorPage(professor.id)}>
                                                Editar
                                                </button>
                                                <button className="botao-acao botao-excluir" onClick={() => ExcluirProfessor(professor.id)}>
                                                Excluir
                                                </button>
                                                </td>
                                            </tr>
                                      ))    
                                    )}
                                </tbody>
                    </table>
            </div>

            
        </PaginaLayout>


    </>
 )
}
export default Professores

/*
*/

