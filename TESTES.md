# Checklist de validação no smartphone

Marque apenas depois de executar cada teste. Use dados fictícios.

- [ ] Abrir o aplicativo com Expo Go em dispositivo físico.
- [ ] Login vazio: mensagem de validação.
- [ ] Login com senha incorreta: mensagem de credenciais inválidas.
- [ ] Login correto: abre dashboard.
- [ ] Cadastro: criar conta de teste e confirmar e-mail se necessário.
- [ ] Criar receita de R$ 1.000,00 (Salário).
- [ ] Criar despesa de R$ 120,50 (Alimentação).
- [ ] Conferir saldo de R$ 879,50 em conta inicialmente vazia.
- [ ] Editar despesa para R$ 100,00; saldo esperado R$ 900,00.
- [ ] Filtrar por receita e despesa; retornar a Todos.
- [ ] Excluir despesa após confirmação; saldo esperado R$ 1.000,00.
- [ ] Testar vibração no perfil e ao salvar/excluir (depende do aparelho e configurações do sistema).
- [ ] Testar valor zero, negativo, texto e descrição vazia.
- [ ] Fechar totalmente e reabrir: sessão e lançamentos mantidos.
- [ ] Desconectar internet com app aberto e puxar lista: erro; reconectar e atualizar.
- [ ] Sair da conta e tentar voltar: telas privadas não acessíveis.
- [ ] Entrar com segunda conta: não deve ver lançamentos da primeira.
- [ ] Conferir teclado, rolagem e áreas seguras no aparelho.
- [ ] Capturar telas reais e atualizar README.
- [ ] Executar npm test e npx expo-doctor.
- [ ] Conferir repositório público, commits reais e credenciais de demonstração.

## Segurança

No Supabase, confirme que RLS está habilitado na tabela transactions e que existem as quatro políticas de proprietário. Para um teste adicional, use o cliente Supabase com sessão da segunda conta e tente consultar/alterar/excluir um ID da primeira: a consulta não deve retornar a linha, e as operações não devem modificá-la. Não use o SQL Editor administrativo para simular o usuário, pois ele pode ignorar RLS.
