import { ListaMateriasStyled, ListaStyled, ColunaStyled } from "./style"
import MateriaModelLista from "../MateriaModelLista"
import { useState } from "react";

function ListaMaterias(){

    const [itens, setItens] = useState([
    { id: 1, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 2, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 3, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 4, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 5, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 6, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    { id: 7, codigo: "ecct2323", nome: "Estudar React", CH: "60h" },
    ]);


    function handleRemove(id) {
    setItens((atual) => atual.filter((item) => item.id !== id));
    }


    return(
        <ListaMateriasStyled>
            <ColunaStyled>
                Materias Do aluno
                <ListaStyled>
                    {itens.map((item) => (
                        <MateriaModelLista key={item.id} id={item.id} item={item} onRemove={handleRemove}/>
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