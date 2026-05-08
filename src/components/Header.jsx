import { ActionIcon, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import './Header.css';

const Header = ({onBusca}) => {
    return (
        <header className="header">
            <TextInput
                className='input'
                placeholder="Pesquisar projetos..."
                color='rgb(0, 0, 0)'
                leftSection={
                    <ActionIcon
                    color='#888888'
                    >
                        <IconSearch size={16}></IconSearch>
                    </ActionIcon> }
                onChange={(e) => onBusca && onBusca(e.target.value)}
                
                
            />
        </header>
    );
};

export default Header;
