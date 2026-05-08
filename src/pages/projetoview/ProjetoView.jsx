import { useState } from "react";
import { SimpleGrid } from "@mantine/core";
import './ProjetoView.css';
import ProjetoCard from "./ProjetoCard";
import ProjetoDetails from "../projetodetails/ProjetoDetails";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const ProjetoView = () => {
    
    const [projeto] = useState([
        { titulo: "Artemis III", bandeira: "eua.png", descricao: "Missão tripulada da NASA para pousar humanos na superfície lunar pela primeira vez desde 1972, com foco no Polo Sul da Lua.", fotoProjeto: "artemis.jpg", status: true },
        { titulo: "James Webb Space Telescope", bandeira: "eua.png", descricao: "Telescópio espacial infravermelho da NASA projetado para observar as primeiras galáxias formadas após o Big Bang.",fotoProjeto: null, status: true },
        { titulo: "Mars Sample Return", bandeira: "eua.png", descricao: "Missão conjunta NASA/ESA para coletar e trazer amostras do solo marciano coletadas pelo rover Perseverance.",fotoProjeto:null, status: true },
        { titulo: "Europa Clipper", bandeira: "eua.png", descricao: "Sonda da NASA destinada a investigar a lua Europa de Júpiter em busca de condições habitáveis em seu oceano subsuperficial.", fotoProjeto: null, status: true },
        { titulo: "Starship HLS", bandeira: "eua.png", descricao: "Veículo lunar da SpaceX selecionado pela NASA para transportar astronautas da órbita lunar à superfície da Lua.", fotoProjeto: null, status: false },
        { titulo: "DRAGONFLY", bandeira: "eua.png", descricao: "Missão da NASA que enviará um drone rotorcraft para explorar a superfície de Titã, lua de Saturno.", status: false },
        { titulo: "ExoMars Rosalind Franklin", bandeira: "russia.png", descricao: "Rover europeu-russo para buscar sinais de vida passada ou presente em Marte perfurando até 2 metros de profundidade.", fotoProjeto: "exomars.png", status: false },
        { titulo: "Luna-27", bandeira: "russia.png", descricao: "Missão russa para pousar no Polo Sul lunar e analisar o solo em busca de água e recursos voláteis.", status: false },
        { titulo: "Tianwen-2", bandeira: "china.png", descricao: "Missão chinesa para coletar amostras do asteroide Kamoʻoalewa e depois explorar um cometa do cinturão principal.", fotoProjeto:null, status: true },
        { titulo: "Chang'e 7", bandeira: "china.png", descricao: "Missão chinesa para explorar o Polo Sul da Lua, incluindo um mini voador para investigar crateras permanentemente sombreadas.", fotoProjeto:null, status: true },
        { titulo: "Mangalyaan 2", bandeira: "india.png", descricao: "Segunda missão orbital de Marte da ISRO, com instrumentos científicos aprimorados para estudar a atmosfera marciana.", fotoProjeto:null, status: false },
        { titulo: "Aditya-L1", bandeira: "india.png", descricao: "Primeira missão solar da Índia, posicionada no ponto de Lagrange L1 para observar continuamente o Sol.", fotoProjeto:null, status: true },
        { titulo: "JUICE", bandeira: "europa.png", descricao: "Missão da ESA para estudar as luas geladas de Júpiter — Ganimedes, Calisto e Europa — em busca de oceanos subsuperficiais.", fotoProjeto:null, status: true },
        { titulo: "Hera", bandeira: "europa.png", descricao: "Missão da ESA para investigar o asteroide Dimorphos após o impacto da missão DART da NASA.", fotoProjeto:null, status: true },
        { titulo: "MMX", bandeira: "japao.png", descricao: "Missão japonesa para explorar as luas de Marte, Fobos e Deimos, e retornar amostras de Fobos à Terra.", fotoProjeto:null, status: true },
        { titulo: "XRISM", bandeira: "japao.png", descricao: "Telescópio de raios-X japonês para estudar plasma de alta temperatura em galáxias, aglomerados e remanescentes de supernovas.", fotoProjeto:null, status: true },
        { titulo: "FARQUHAR", bandeira: "brasil.png", descricao: "Missão brasileira em desenvolvimento para observação da Terra com foco em monitoramento ambiental e mudanças climáticas.", fotoProjeto:null, status: false },
        { titulo: "Missão Centena", bandeira: "brasil.png", descricao: "Projeto da AEB para formação de recursos humanos e desenvolvimento de microssatélites nacionais até 2030.", fotoProjeto:null, status: true },
    ])
    

    const [selecionado, setSelecionado] = useState(null);
    const [pagina, setPagina] = useState(1);
    const [busca, setBusca] = useState('');
    const POR_PAGINA = 12;
    const projetosFiltrados = projeto.filter(
        (p) => p.titulo.toLocaleLowerCase().includes(busca.toLocaleLowerCase()));
    const totalPaginas = Math.ceil(projetosFiltrados.length / POR_PAGINA);
    const inicio = (pagina - 1) * POR_PAGINA;
    const paginados = projetosFiltrados.slice(inicio, inicio + POR_PAGINA);

    if (selecionado)
        return <ProjetoDetails {...selecionado} onVoltar={() => { setSelecionado(null); setBusca(''); }} />


    return (
        <>
            <Header onBusca={setBusca}/>
            <div className="projeto-view__grid-wrapper">
                <SimpleGrid cols={6} spacing="sm" verticalSpacing="xl" px="md" pt="md" pb={80} w="fit-content">
                {paginados.map((projeto, index) => (
                    <ProjetoCard
                        key={index}
                        projeto={projeto}
                        onClick={() => setSelecionado(projeto)}
                    />
                ))}
                </SimpleGrid>

            </div>
            
            <Footer total={totalPaginas} value={pagina} onChange={setPagina} />
        </>
    )
}

export default ProjetoView;