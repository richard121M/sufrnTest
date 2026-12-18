import { createGlobalStyle } from "styled-components";

const MyGlobalStyles = createGlobalStyle`
    #root {
        height:100%;
        width:100%;

    }
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        background-color: white;
    }

    body {
        height: 100vh;
        width: 100vw;
        border: 1px solid black;
    }
`

export default MyGlobalStyles