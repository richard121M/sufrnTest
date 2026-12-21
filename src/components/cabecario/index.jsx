import { CabecarioStyled } from "./style"
import { carregarDados } from "../../storage/mainDB"

import { useState } from "react";

function Cabecario(){


    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState(null);


    const handleClick = async () => {
        setLoading(true);
        

        try {
        await carregarDados();
        } catch (err) {
        setErro(err.message);
        } finally {
        setLoading(false);
        }
    };

    return(
        <CabecarioStyled>
            <button onClick={handleClick} disabled={loading}>{loading ? "Salvando..." : "Salvar"}</button>
            <button>teste do botao</button>
            <button>teste do botao</button>
        </CabecarioStyled>
    )

}

export default Cabecario