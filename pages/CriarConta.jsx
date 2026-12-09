
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './CriarConta.css'

function CriarConta() {

	const [nome, setNome] = useState('')
	const [email, setEmail] = useState('')
	const [senha, setSenha] = useState('')
	const [confirmarSenha, setConfirmarSenha] = useState('')

	const navegar = useNavigate()

	async function criarConta(evento) {
		evento.preventDefault()

		if (senha !== confirmarSenha) {
			alert('As senhas não são iguais!')
			return
		}

		if (senha.length < 6) {
			alert('A senha deve ter pelo menos 6 caracteres!')
			return
		}

		const { error } = await supabase.auth.signUp({
			email: email.trim(),
			password: senha,
			options: {
				data: {
					nome: nome.trim()
				}
			}
		})

		if (error) {
			alert('Erro ao criar conta: ' + error.message)
			return
		}

		alert('Cadastro realizado! Verifique seu e-mail para confirmar a conta.')

		navegar('/')
	}

	return (
		<div className="pagina-login">
			<form className="formulario-cadastrar" onSubmit={criarConta}>

				<div className="formulario-cadastrar-campos">
							<h1>Sistema de Qualidade do Ensino</h1>
							<h2>Criar Conta</h2>

							<label>Nome completo:</label>
							<CampoTexto
								label=""
								tipo="text"
								value={nome}
								onChange={(evento) => setNome(evento.target.value)}
							/>

							<label>E-mail:</label>
							<CampoTexto
								label=""
								tipo="email"
								value={email}
								onChange={(evento) => setEmail(evento.target.value)}
							/>

							<label>Senha:</label>
							<CampoTexto
								label=""
								tipo="password"
								value={senha}
								onChange={(evento) => setSenha(evento.target.value)}
							/>

							<label>Confirmar senha:</label>
							<CampoTexto
								label=""
								tipo="password"
								value={confirmarSenha}
								onChange={(evento) => setConfirmarSenha(evento.target.value)}
							/>

					</div>
					<br />

							<Botao type="submit">Criar Conta</Botao>

							<p>
								Já possui uma conta?
							</p>

							<Link to="/">
								VOLTAR AO LOGIN
							</Link>
				
			</form>
		</div>
	)
}

export default CriarConta
		