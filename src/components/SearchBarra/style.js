import styled from "styled-components";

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
export {SearchBarraStyled, FormsInfoStyled}