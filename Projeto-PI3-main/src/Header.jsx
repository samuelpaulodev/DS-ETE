function Header(props) {
    return (
        <header>
            <h1 className="titulo">Bem-vindo {props.title}</h1>
        </header>
    );
}

export default Header;
