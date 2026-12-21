import { MessaStyled, HomeStyled} from "./style"
import Painel from "../../components/Painel"
import SearchBarra from "../../components/SearchBarra"
import Cabecario from "../../components/cabecario"
import ListaMaterias from "../../components/ListaMaterias"


import { useState } from "react";
function Home(){

    const [itens, setItens] = useState([
    { id: 1, codigo: "ecct2323", nome: "Estudar React", CH: "60h" }]);

    const adicionarNaLista = (novoItem) => {
        const jaExiste = itens.some((item) => item.codigo === novoItem.codigo);
        // const newid = itens.at(-1) + 1;
        if (!jaExiste) {
        setItens((itens) => [...itens, novoItem]);
        }
    };


    function handleRemove(codigo) {
        setItens((atual) => atual.filter((item) => item.codigo !== codigo));
    }

    return(
        <HomeStyled>
            <Cabecario></Cabecario>
            <MessaStyled>
                <Painel>
                    <ListaMaterias lista={itens} handleRemove={handleRemove}> 
                    </ListaMaterias>
                </Painel>
            </MessaStyled>
            <SearchBarra addFunction={adicionarNaLista}></SearchBarra>
        </HomeStyled>

    )
}

export default Home