import React, { useState } from "react";
import styled,{ThemeProvider} from "styled-components";
import {GlobalStyles, MyRoutes, Sidebar} from "./index";
import {Device} from "./styles/breakpoints";
import {useThemeStore} from "./store/ThemeStore";

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const {themeStyle} = useThemeStore();
    return (
        <ThemeProvider theme={themeStyle}>
            <Container className={sidebarOpen?"active":""}>
                <GlobalStyles/>
                <section className="contentSidebar"><Sidebar state={sidebarOpen} setState={()=>setSidebarOpen(!sidebarOpen)}/></section>
                <section className="contentMenuambur">menu ambur</section>
                <section className="contentRouters">
                    <MyRoutes/>
                </section>
            </Container>
        </ThemeProvider>
    );
}
const Container = styled.main`
    display: grid;
    grid-template-columns: 1fr;
    transition: 0.1s ease-in-out;
    color: ${({theme})=>theme.text};
    .contentSidebar {
        display:none;
        /*background-color:rgba(78, 45, 78, 0.5);*/
    }
    .contentMenuambur {
        position:absolute;
        /*background-color:rgba(247, 231, 247, 0.5);*/
    }
    .contentRouters {
        /*background-color:rgba(39, 12, 39, 0.5);*/
        grid-column :1;
        width: 100%;
    }
    @media ${Device.tablet}{
        grid-template-columns: 88px  1fr;
        &.active{
            grid-template-columns: 260px  1fr;
        }
        .contentSidebar{
            display:initial;
        }
        .contentMenuambur{
            display:none;
        }
        .contentRouters{
            grid-column :2;
        }
    }
`
export default App;