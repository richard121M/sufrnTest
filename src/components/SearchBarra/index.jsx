import { SearchBarraStyled, FormsInfoStyled, SpaceSearchBar, UlSearchBar } from "./style"
import { filtrarDados } from "../../storage/mainDB";
import { useState } from "react";

function SearchBarra(){

    const [nome, setNome] = useState('');
    const [codigo, setCodigo] = useState('');
    const [materiaLista, setMateriaLista] = useState([]);

    const handleClick = () => {
        const filt = {nome: nome, codigo: codigo};
        const dadoss = filtrarDados(filt);
        setMateriaLista(dadoss);
    };


    return(
            <SpaceSearchBar>
                <UlSearchBar>
                    {materiaLista.map((mat) => ( <p>{mat.codigo} - {mat.nome}</p> ))}
                </UlSearchBar>
                <SearchBarraStyled>
                    <FormsInfoStyled>
                        <input type="text" name="" id="" placeholder="codigo" onChange={(e) => {setCodigo(e.target.value); handleClick()}} />
                        <input type="text" name="" id="" placeholder="nome" onChange={(e) => {setNome(e.target.value); handleClick()}} />
                    </FormsInfoStyled>
                </SearchBarraStyled>
            </SpaceSearchBar>
    )
}

export default SearchBarra