import { PainelStyled } from "./style"

function Painel({children}){
    return(
            <PainelStyled>
                {children}
            </PainelStyled>
    )
}

export default Painel