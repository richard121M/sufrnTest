import { MateriaModelListaStyled } from "./style"


function MateriaModelLista({item, onRemove}){

    return(
        <MateriaModelListaStyled>
            <div>{item.codigo}</div>
            <h1>{item.nome}</h1>
            <div><h1>{item.CH}</h1>
                <button type="button" onClick={ () => onRemove(item.codigo) }>
                    Remover
                </button>
            </div>
        </MateriaModelListaStyled>
    )

}

export default MateriaModelLista