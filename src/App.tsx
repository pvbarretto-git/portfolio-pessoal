import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import { useState } from 'react';

function App() {

  const [titulo, setarTitulo] = useState('Pesquisar:')
  const [texto, setarTexto] = useState('Escolha uma opção para saber mais...')

  const gitHubFlechaAzul = () => {
    window.open('https://github.com/pvbarretto-git/Neurodivergencia-Apresentacao-Web.git', '_blank', 'noopener,noreferrer');
  };

  const robloxGameLink = () => {
    window.open('https://www.roblox.com/games/137053319422687/Social-Club', '_blank', 'noopener,noreferrer');
  };  
  function comptState() {
    setarTitulo('Sobre Mim')
    setarTexto('\nSou estudante de Engenharia de Computação pela Universidade de Fortaleza. \n\nDesenvolvimento de softwares e Internet das Coisas (IoT) são minha paixão. \n\nCrio soluções práticas com criatividade.')
  }

  function habilState() {
    setarTitulo('Hard Skills')
    setarTexto('\nProgramação em HTML, CSS, Javascript, React, C, Python e Lua. \n\nInglês avançado. \n\nAnálise de dados e estatísticas. \n\nRaciocínio Lógico e Algorítmico \n\nPacote Office completo.')
  }
  function interpState() {
    setarTitulo('Soft Skills')
    setarTexto('\nInteligência emocional, resiliência, adaptabilidade e trabalho em equipe. \n\nVisão sistêmica e mentalidade data-driven aplicada à resolução de problemas. \n\nForte raciocínio lógico e resolução de problemas. \n\nComunicação assertiva focada na experiência do usuário e na otimização contínua de processos logísticos e operacionais. ')
  }

  return (
    <Parallax pages={3}>
      <ParallaxLayer offset={0} speed={.5} id="pllx_fundo">
        <ParallaxLayer offset={0} speed={.5} className="container">
          <div className="photo"></div>
            <h1>Pedro Barretto</h1>
            <h2>Estudante de Engenharia da Computação.</h2>
        </ParallaxLayer>

      </ParallaxLayer>

      <ParallaxLayer offset={1} speed={2} id="pllx_perf">
        <h1>Perfil</h1>
        <div id="hold_bot">
          <button className="caract" onClick={comptState}>
            SOBRE MIM
          </button>

          <button className="caract" onClick={habilState}>
            HARD SKILLS
          </button>

          <button className="caract" onClick={interpState}>
            SOFT SKILLS
          </button>
        </div>

        <div className="bloco_container">
            <div id="bloco_titulo">{titulo}</div>
            <div id="bloco_texto">{texto}</div>
        </div>

      </ParallaxLayer>

      <ParallaxLayer offset={2} speed={1.3} className="container" id="pllx_proj">
        <h1>Projetos</h1>

        <div id="proj_lista">
          <button className="bloco_container proj_container" id="flecha-azul" onClick={gitHubFlechaAzul}>
            <div className="proj_texto">
                <p>
                  <strong>Site Expositório Acadêmico</strong> <br />
                  Desenvolvido como substituto das apresentações tradicionais estilo powerpoint. O site foi apresentado durante uma feira tecnológica para auxiliar na apresentação do protótipo de uma IA com foco no auxílio de pessoas neurodivergentes.
                </p>
              </div>  
          </button>

          <button className="bloco_container proj_container" id="roblox_game" onClick={robloxGameLink}>
            <div className="proj_texto">
                <p>
                  <strong>Desenvolvedor de Jogos</strong> <br />
                  Uma demonstração de um projeto de jogo desenvolvido utilizando a linguagem de programação Lua, na plataforma Roblox Studio.
                </p>
              </div>  
          </button>

          
        </div>
      
      </ParallaxLayer>



    </Parallax>
  );
}

export default App;
