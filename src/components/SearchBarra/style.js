import styled from "styled-components";

const UlSearchBar =  styled.ul `
    position: fixed;
    display: flex;
    background-color: rgba(0,0,0,0.2);
    flex-direction: column; /* use row para lista horizontal */
    gap: 4px;       
    bottom: 12%;
`

const SpaceSearchBar =  styled.div `
    
    color: gray;
    display:flex;
    /* align-items: center; */
    justify-content: center;

`



const SearchBarraStyled = styled.div `
    color: gray;
    display: grid;
    grid-template-columns: 10fr 1fr;
    grid-template-rows: 1fr;
    padding: 8px;
    margin: 10px;
    gap:4px;
    
    background-color: yellow;
    border-radius: 12px;
`

 const FormsInfoStyled = styled.div `
    color: gray;
    display: grid;
    grid-template-columns: 1fr 4fr;
    grid-template-rows: 1fr;
    gap:4px;
    background-color: yellow;
`
export {SearchBarraStyled, FormsInfoStyled, SpaceSearchBar, UlSearchBar}