import styled from "styled-components";

const UlSearchBar =  styled.ul `
    position: fixed;
    display: flex;
   
    flex-direction: column; /* use row para lista horizontal */
    gap: 4px;       
    bottom: 12%;
`

const SpaceSearchBar =  styled.div `
    display:flex;
    /* align-items: center; */
    justify-content: center;

`

const ElementP = styled.p`
    border: 1px solid black;
    color: white;
    cursor: pointer;
    background-color: rgb(0, 0, 0,0.75);
    &:hover {
        background-color: #1d4ed8;
        transform: translateY(-1px);
    }
`

const SearchBarraStyled = styled.div `
    display: grid;
    grid-template-columns: 1fr 4fr;
    grid-template-rows: 1fr;
    padding: 8px;
    margin: 10px;
    gap:4px;
    
    background-color: yellow;
    border-radius: 12px;
`

 const FormsInfoStyled = styled.div `
    display: grid;
    grid-template-columns: 1fr 4fr;
    grid-template-rows: 1fr;
    gap:4px;
    background-color: yellow;
`
export {SearchBarraStyled, FormsInfoStyled, SpaceSearchBar, UlSearchBar, ElementP}