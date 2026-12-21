import dados from './materiasDatabase/materias.json'
async function carregarDados() {
  console.log(dados.materias);
}

function filtrarDados(filtro){
  const dadosFiltrados = dados.materias.filter((mat) => {
    var isCodigo = true
    var isNome = true
    if (filtro.codigo.length > 0){
      isCodigo = mat.codigo.includes(filtro.codigo.toUpperCase())
    }
    if (filtro.nome.length > 0){
      const nomeMaiusculo = mat.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
      const nomeFiltro = filtro.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
      
      isNome = nomeMaiusculo.includes(nomeFiltro);
    }
    return (isCodigo && isNome)
  })
  return dadosFiltrados.slice(0, 20);
}

export {carregarDados,filtrarDados}