import { MateriaModelListaStyled } from "./style"

function MateriaModelLista({codigo, nome, cargaHoraria}){
    return(
        <MateriaModelListaStyled>
            <div>{codigo}</div>
            <h1>{nome}</h1>
            <div>{cargaHoraria}</div>
        </MateriaModelListaStyled>
    )

}

export default MateriaModelLista