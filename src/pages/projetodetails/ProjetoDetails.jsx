import { Button, Divider, Image, Switch} from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { useState } from 'react';
import Header from '../../components/Header';
import './ProjetoDetails.css';

const ProjetoDetails = (props) => {
    const [checked, setChecked] = useState(props.status);
    const [load, setLoad] = useState(false);
    return (
        <>
            <Header/>
            <main className="projeto-details__main">
                <section className="projeto-details__foto-section">
                    <Button
                        leftSection={<IconArrowLeft size={16}/>}
                        onClick={props.onVoltar}
                        variant="outline"
                        styles={{
                            root: {
                                border: "2px solid #ffffff",
                                color: "#ffffff",
                                backgroundColor: "#121B46",
                                borderRadius: "8px",
                            },
                            rootHovered: {
                                backgroundColor: "white",
                                color: "white",
                            },
                        }}
                    >
                        Voltar
                    </Button>
                    <Image
                        src={"./src/assets/projetos/".concat(props.fotoProjeto)}
                        fallbackSrc="./src/assets/projetos/erroImage.jpg"
                        loading='lazy'
                        fit='fill'
                    />
                </section>

                <section className="projeto-details__info-section">
                    <h1>{props.titulo}</h1>
                    <Image
                        src={"./src/assets/flag/".concat(props.bandeira)}
                        loading='lazy'
                        onLoad={() => setLoad(true)}
                        fit="fill"
                        alt={'Bandeira do'.concat(props.bandeira)}
                        className="projeto-details__bandeira"
                        style={{ opacity: load ? 1 : 0 }}
                    />

                    <section>
                        <Switch
                            checked={checked}
                            color={checked ? "green" : "red"}
                            labelPosition='left'
                            label={checked ? "Ativo" : "Inativo"}
                        />
                    </section>

                    <section>
                        <Divider className="projeto-details__divider"/>
                        <h2>Descrição</h2>
                        {props.descricao && props.descricao.length > 0 ?
                            <p>{props.descricao}</p> :
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas, a in. Ratione sint expedita dolore a, molestiae eum natus voluptatum distinctio beatae assumenda, delectus maxime, optio pariatur! Sed, error explicabo?Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit pariatur quas numquam, unde incidunt enim doloremque cum id, soluta aliquid harum voluptas distinctio. Sit odit amet unde, obcaecati natus officia!Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi hic quibusdam officia, autem ad officiis vero odit dignissimos molestias necessitatibus quia dicta repellendus sed amet, dolorum voluptatum tempore esse cumque!</p>
                        }
                    </section>

                    {props.passo && (
                        <section>
                            <Divider className="projeto-details__divider"/>
                            <h2>Passo a passo</h2>
                            {props.passo}
                        </section>
                    )}
                </section>
            </main>
        </>
    )
}

export default ProjetoDetails;