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
    height: 120%;
    display: block;
`

export {ListaMateriasStyled, ListaStyled, ColunaStyled}