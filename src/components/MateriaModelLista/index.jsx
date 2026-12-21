import { MateriaModelListaStyled } from "./style"


function MateriaModelLista({id,item, onRemove}){

    return(
        <MateriaModelListaStyled>
            <div>{item.codigo}</div>
            <h1>{item.nome}</h1>
            <div><h1>{item.CH}</h1>
                <button type="button" onClick={() => onRemove(id)}>
                    Remover
                </button>
            </div>
        </MateriaModelListaStyled>
    )

}

export default MateriaModelLista