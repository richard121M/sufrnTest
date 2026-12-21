import styled from "styled-components";

const ListaMateriasStyled = styled.div `
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: space-around;
`
const ColunaStyled = styled.div `
    width: 100%;
    background-color: red;
    border: 1px solid black;
    flex-direction:column;
    
    display: flex;
`
const ListaStyled = styled.div `
    background-color: gray;
    height: 100%;
    /* flex: 1; */
    min-height: 0; /* essencial para o scroll funcionar no flex */
    /* display: block; */
    overflow-y: scroll;  
    overflow-x: hidden; 
`

export {ListaMateriasStyled, ListaStyled, ColunaStyled}