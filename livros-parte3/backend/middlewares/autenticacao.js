// backend/middlewares/autenticacao.js

// 401: não sei quem você é
function exigirLogin(req, res, next) {
  if (!req.session.usuario) {
    return res.status(401).json({ erro: 'Faça login para continuar' });
  }
  next();
}

function exigirPapel(papel) {
  return (req, res, next) => {
    if (req.session.usuario.papel !== papel) {
      return res.status(403).json({ erro: 'Acesso negado: permissão insuficiente' });
    }
    next();
  };
}

module.exports = { exigirLogin, exigirPapel };
