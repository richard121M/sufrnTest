import { ListaMateriasStyled, ListaStyled, ColunaStyled } from "./style"
import MateriaModelLista from "../MateriaModelLista"
import { useState } from "react";

function ListaMaterias({lista, handleRemove}){

    return(
        <ListaMateriasStyled>
            <ColunaStyled>
                Materias Do aluno
                <ListaStyled>
                    {lista.map((item) => (
                        <MateriaModelLista key={item.id} item={item} onRemove={handleRemove}/>
                    ))}

                </ListaStyled>
            </ColunaStyled>
            <ColunaStyled>
                Materias Que ele pode Cursar
                <ListaStyled>
                    oi
                </ListaStyled>
            </ColunaStyled>

        </ListaMateriasStyled>
    )
}

export default ListaMaterias