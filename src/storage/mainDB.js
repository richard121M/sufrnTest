import dados from './materiasDatabase/materias.json'
async function carregarDados() {
  console.log(dados.materias);
}

function filtrarDados(filtro){
  const dadosFiltrados = dados.materias.filter((mat) => {
    var isCodigo = false
    var isNome = false
    if (filtro.codigo.length > 0){
      isCodigo = mat.codigo.includes(filtro.codigo.toUpperCase())
    }
    if (filtro.nome.length > 0){
      isNome = mat.nome.includes(filtro.nome.toUpperCase())
    }
    return (isCodigo || isNome)
  })
  return dadosFiltrados
}

export {carregarDados,filtrarDados}