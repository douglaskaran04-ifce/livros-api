// backend/controllers/auth-controller.js
const bcrypt = require('bcrypt');
const UsuarioModel = require('../models/usuario-model');

async function cadastrar(req, res) {
  const { email, senha } = req.body || {};

  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  if (typeof senha !== 'string' || senha.length < 6) {
    return res.status(400).json({ erro: 'A senha deve ter pelo menos 6 caracteres' });
  }
  if (UsuarioModel.buscarPorEmail(email.trim())) {
    return res.status(409).json({ erro: 'E-mail já cadastrado' });
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const usuario = UsuarioModel.criar({ email: email.trim(), senhaHash });

  res.status(201).json(usuario);
}

async function login(req, res) {
  const { email, senha } = req.body || {};

  if (typeof email !== 'string' || typeof senha !== 'string') {
    return res.status(400).json({ erro: 'Informe e-mail e senha' });
  }

  const usuario = UsuarioModel.buscarPorEmail(email.trim());
  if (!usuario) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
  if (!senhaValida) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  req.session.usuario = {
    id: usuario.id,
    email: usuario.email,
    papel: usuario.papel
  };

  res.json(req.session.usuario);
}

function quemSouEu(req, res) {
  res.json(req.session.usuario);
}

function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao encerrar a sessão' });
    }
    res.clearCookie('connect.sid'); // nome padrão do cookie
    res.status(204).send();
  });
}

module.exports = { cadastrar, login, quemSouEu, logout };
