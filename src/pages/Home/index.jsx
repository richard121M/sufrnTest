import { MessaStyled, HomeStyled} from "./style"
import Painel from "../../components/Painel"
import SearchBarra from "../../components/SearchBarra"

function Home(){
    return(
        <HomeStyled>
            <header> TESTE </header>
            <MessaStyled>
                <Painel></Painel>
            </MessaStyled>
            <SearchBarra></SearchBarra>
        </HomeStyled>

    )
}

export default Home