import styled from "styled-components";

export function Title({ children, ...props }) {
    return <StyledTitle {...props}>{children}</StyledTitle>;
}

const StyledTitle = styled.h1`
    font-size: 2.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colortitlecard};
    margin: 0 0 2.5rem 0;
    text-align: center;
    font-family: "Poppins", sans-serif;
`;