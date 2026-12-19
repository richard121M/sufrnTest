import { ListaMateriasStyled, ListaStyled, ColunaStyled } from "./style"
import MateriaModelLista from "../MateriaModelLista"


function ListaMaterias(){
    return(
        <ListaMateriasStyled>
            <ColunaStyled>
                Materias Do aluno
                <ListaStyled>
                    <MateriaModelLista codigo="123123" nome="oioi" cargaHoraria="oioioi"/>
                    <MateriaModelLista codigo="123123" nome="oioi" cargaHoraria="oioioi"/>
                    <MateriaModelLista codigo="123123" nome="oioi" cargaHoraria="oioioi"/>
                    <MateriaModelLista codigo="123123" nome="oioi" cargaHoraria="oioioi"/>
                    <MateriaModelLista codigo="123123" nome="oioi" cargaHoraria="oioioi"/>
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