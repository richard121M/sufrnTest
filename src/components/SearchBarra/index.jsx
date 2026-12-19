import { SearchBarraStyled, FormsInfoStyled } from "./style"

function SearchBarra(){
    return(
            <SearchBarraStyled>
                <FormsInfoStyled>
                    <input type="text" name="" id="" placeholder="codigo"/>
                    <input type="text" name="" id="" placeholder="nome" />
                </FormsInfoStyled>
                {/* <input type="text" name="" id="" /> */}
                <input type="button" value="+" />
            </SearchBarraStyled>
    )
}

export default SearchBarra