// Exemplo 11: Função dentro de objeto
// Objeto com método que retorna uma saudação.
const usuario = {
  nome: 'João',
  saudacao: function () {
    return 'Olá, ' + this.nome + '!';
  }
};
console.log(usuario.saudacao());