import styled from "styled-components";

const MessaStyled = styled.section`
    color: red;
    background-color: blue;   
    padding: 10px 10px 10px 10px;
    height: 100%;
`

const HomeStyled = styled.div`
    display: grid;
    height: 100%;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 12fr 2fr;
`

export {MessaStyled, HomeStyled}