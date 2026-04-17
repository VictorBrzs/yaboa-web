import React from 'react';
import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import Curriculo from '../../assets/ficha_de_equipe_-_threehits1.pdf';
import profileImage from '../../assets/logo-threehits.png';

export default function Sobre() {
  const footer = (
    <div className="flex flex-column align-items-center">
      <Avatar image={profileImage} shape="circle" className="sobre-avatar" />
      <span className="mt-3">Desenvolvido por equipe threehits.</span>

      <div className="sobre-footer-actions">
        

        <a href={Curriculo} download="ficha_de_equipe_-_threehits1.pdf">
          <Button label="Curriculo" icon="pi pi-download" className="p-button-success" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="sobre flex justify-content-center align-items-center">
      <Card
        title="Yaboa"
        footer={footer}
      >
        <section>
          <h2>Visao Geral </h2>
          <p>
            A  <strong>Yaboa</strong> é um sistema de geolocalização com o intuito de facilitar o
            encontro de eventos pela comunidade de forma mais intuitiva e segura.
          </p>
        </section>

        <section>
          <h2>Tecnologias Utilizadas</h2>
          <ul>
            <li>React para a construcao da interface do usuario</li>
            <li>PrimeReact e PrimeFlex para componentes e layout</li>
            <li>Axios para integracao com APIs REST</li>
            <li>Vite para desenvolvimento e build da aplicacao</li>
          </ul>
        </section>

        <section>
          <h2>Funcionalidades Principais</h2>
          <ul>
            <li>Cadastro e edicao de parceiros</li>
            <li>Cadastro e edicao de empresas externas</li>
            <li>Busca global nas listagens</li>
            <li>Paginacao para grandes volumes de dados</li>
          </ul>
        </section>
      </Card>
    </div>
  );
}
