import { MessaStyled, HomeStyled} from "./style"
import Painel from "../../components/Painel"
import SearchBarra from "../../components/SearchBarra"
import Cabecario from "../../components/cabecario"
import ListaMaterias from "../../components/ListaMaterias"
function Home(){
    return(
        <HomeStyled>
            <Cabecario></Cabecario>
            <MessaStyled>
                <Painel>
                    <ListaMaterias> 
                    </ListaMaterias>
                </Painel>
            </MessaStyled>
            <SearchBarra></SearchBarra>
        </HomeStyled>

    )
}

export default Home