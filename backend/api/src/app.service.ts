
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#102b55">
  <meta name="description" content="Guia de utilização do sistema AgendamentoLabFAP.">
  <title>AgendamentoLabFAP | Guia do Usuário</title>

  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #17253d;
      background: #f5f7fb;
      line-height: 1.65;
    }

    a {
      color: inherit;
    }

    .container {
      width: min(1120px, calc(100% - 40px));
      margin: 0 auto;
    }

    header {
      background: #102b55;
      color: white;
    }

    .navbar {
      min-height: 76px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }

    .logo {
      width: 46px;
      height: 46px;
      display: grid;
      place-items: center;
      border-radius: 12px;
      background: #3979dc;
      font-weight: 800;
      font-size: 15px;
    }

    .brand-name {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: .04em;
    }

    .brand-subtitle {
      display: block;
      color: #b9cce8;
      font-size: 10px;
      letter-spacing: .13em;
    }

    nav {
      display: flex;
      align-items: center;
      gap: 22px;
      font-size: 13px;
    }

    nav a {
      color: #e0eaff;
      text-decoration: none;
    }

    nav a:hover {
      color: white;
      text-decoration: underline;
    }

    .hero {
      padding: 86px 0 82px;
      color: white;
      background:
        radial-gradient(circle at 85% 20%, rgba(71, 132, 226, .28), transparent 32%),
        linear-gradient(120deg, #102b55, #194681);
    }

    .eyebrow {
      margin-bottom: 17px;
      color: #a9cbff;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .17em;
      text-transform: uppercase;
    }

    h1 {
      max-width: 760px;
      margin-bottom: 20px;
      font-size: clamp(37px, 6vw, 60px);
      line-height: 1.12;
      letter-spacing: -.045em;
    }

    .hero-description {
      max-width: 690px;
      color: #d7e5fa;
      font-size: 16px;
      line-height: 1.8;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 30px;
    }

    .button {
      min-height: 46px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 20px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      text-decoration: none;
      transition: .2s;
    }

    .button-primary {
      background: white;
      color: #153a70;
    }

    .button-primary:hover {
      background: #e9f1ff;
      transform: translateY(-2px);
    }

    .button-outline {
      border: 1px solid rgba(255,255,255,.4);
      color: white;
    }

    .button-outline:hover {
      background: rgba(255,255,255,.1);
    }

    main {
      padding: 58px 0;
    }

    .section {
      margin-bottom: 55px;
    }

    .section-label {
      margin-bottom: 8px;
      color: #3979dc;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .14em;
      text-transform: uppercase;
    }

    h2 {
      margin-bottom: 12px;
      color: #142b4d;
      font-size: 27px;
      letter-spacing: -.025em;
    }

    .section-description {
      max-width: 720px;
      margin-bottom: 24px;
      color: #66758d;
      font-size: 14px;
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }

    .step {
      padding: 23px 19px;
      border: 1px solid #e4eaf3;
      border-radius: 12px;
      background: white;
    }

    .step-number {
      width: 35px;
      height: 35px;
      display: grid;
      place-items: center;
      margin-bottom: 17px;
      border-radius: 9px;
      background: #eaf1ff;
      color: #2863ba;
      font-size: 13px;
      font-weight: 800;
    }

    .step h3 {
      margin-bottom: 9px;
      color: #18345d;
      font-size: 15px;
    }

    .step p {
      color: #68778c;
      font-size: 12px;
      line-height: 1.8;
    }

    .profiles {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .profile {
      padding: 23px;
      border: 1px solid #e4eaf3;
      border-radius: 12px;
      background: white;
    }

    .profile-icon {
      width: 43px;
      height: 43px;
      display: grid;
      place-items: center;
      margin-bottom: 14px;
      border-radius: 10px;
      background: #eaf1ff;
      color: #2863ba;
      font-size: 20px;
    }

    .profile h3 {
      margin-bottom: 8px;
      color: #18345d;
      font-size: 16px;
    }

    .profile p {
      color: #68778c;
      font-size: 13px;
      line-height: 1.8;
    }

    .profile ul {
      margin: 13px 0 0 17px;
      color: #53657e;
      font-size: 12px;
    }

    .profile li {
      margin-bottom: 6px;
    }

    .instructions {
      padding: 30px;
      border: 1px solid #e4eaf3;
      border-radius: 14px;
      background: white;
    }

    .instruction-item {
      display: grid;
      grid-template-columns: 32px 1fr;
      gap: 14px;
      padding: 17px 0;
      border-bottom: 1px solid #edf0f5;
    }

    .instruction-item:last-child {
      border-bottom: 0;
    }

    .instruction-number {
      width: 29px;
      height: 29px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #eaf1ff;
      color: #2863ba;
      font-size: 12px;
      font-weight: 800;
    }

    .instruction-item h3 {
      margin-bottom: 4px;
      color: #18345d;
      font-size: 14px;
    }

    .instruction-item p {
      color: #68778c;
      font-size: 13px;
    }

    .faq {
      display: grid;
      gap: 12px;
    }

    .faq-item {
      padding: 20px;
      border: 1px solid #e4eaf3;
      border-radius: 10px;
      background: white;
    }

    .faq-item h3 {
      margin-bottom: 7px;
      color: #18345d;
      font-size: 14px;
    }

    .faq-item p {
      color: #68778c;
      font-size: 13px;
    }

    .cta {
      padding: 38px;
      border-radius: 15px;
      background: #102b55;
      color: white;
      text-align: center;
    }

    .cta h2 {
      color: white;
    }

    .cta p {
      max-width: 580px;
      margin: 0 auto;
      color: #d0dff5;
      font-size: 14px;
    }

    .cta .button {
      margin-top: 22px;
    }

    footer {
      padding: 25px 0;
      border-top: 1px solid #e3e8f0;
      color: #78869a;
      font-size: 11px;
    }

    .footer-content {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
    }

    @media (max-width: 850px) {
      .steps {
        grid-template-columns: repeat(2, 1fr);
      }

      .profiles {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .navbar {
        min-height: 68px;
      }

      nav {
        display: none;
      }

      .hero {
        padding: 62px 0;
      }

      main {
        padding: 42px 0;
      }

      .steps,
      .profiles {
        grid-template-columns: 1fr;
      }

      .instructions,
      .cta {
        padding: 23px;
      }

      h2 {
        font-size: 23px;
      }
    }
  </style>
</head>

<body>
  <header>
    <div class="container navbar">
      <a class="brand" href="/">
        <div class="logo">FAP</div>
        <div>
          <div class="brand-name">AgendamentoLabFAP</div>
          <span class="brand-subtitle">SISTEMA DE AGENDAMENTO</span>
        </div>
      </a>

      <nav>
        <a href="#como-funciona">Como funciona</a>
        <a href="#perfis">Perfis</a>
        <a href="#agendamento">Agendamentos</a>
        <a href="/api-docs">Documentação técnica</a>
      </nav>
    </div>
  </header>

  <section class="hero">
    <div class="container">
      <p class="eyebrow">GUIA DE UTILIZAÇÃO · LABORATÓRIO FAP</p>

      <h1>Seja bem-vindo ao AgendamentoLabFAP.</h1>

      <p class="hero-description">
        Uma plataforma desenvolvida para facilitar a organização e o
        gerenciamento dos laboratórios de informática e redes.
        Aqui você pode entender como realizar cadastros, solicitar
        agendamentos e acompanhar suas solicitações.
      </p>

      <div class="actions">
        <a class="button button-primary"
           href="https://agendamentolabfap.vercel.app/login">
          Acessar o sistema
        </a>

        <a class="button button-outline"
           href="https://agendamentolabfap.vercel.app/cadastro">
          Criar minha conta
        </a>
      </div>
    </div>
  </section>

  <main class="container">

    <section class="section" id="como-funciona">
      <p class="section-label">Primeiros passos</p>
      <h2>Como funciona o sistema?</h2>

      <p class="section-description">
        O AgendamentoLabFAP organiza o processo de utilização dos
        laboratórios em etapas simples. Veja como começar.
      </p>

      <div class="steps">
        <article class="step">
          <div class="step-number">01</div>
          <h3>Crie sua conta</h3>
          <p>
            Alunos e professores podem realizar o cadastro,
            informando seus dados e criando uma senha de acesso.
          </p>
        </article>

        <article class="step">
          <div class="step-number">02</div>
          <h3>Entre na plataforma</h3>
          <p>
            Acesse o sistema utilizando seu e-mail e senha.
            O sistema identifica seu perfil e disponibiliza
            as funcionalidades correspondentes.
          </p>
        </article>

        <article class="step">
          <div class="step-number">03</div>
          <h3>Solicite um agendamento</h3>
          <p>
            Selecione o laboratório, informe a data, o horário
            e a finalidade de utilização do espaço.
          </p>
        </article>

        <article class="step">
          <div class="step-number">04</div>
          <h3>Acompanhe sua solicitação</h3>
          <p>
            Consulte suas solicitações e acompanhe o andamento
            dos pedidos, incluindo aprovações e recusas.
          </p>
        </article>
      </div>
    </section>

    <section class="section" id="perfis">
      <p class="section-label">Acesso por perfil</p>
      <h2>Quem pode utilizar o sistema?</h2>

      <p class="section-description">
        Cada perfil possui permissões e funcionalidades próprias,
        de acordo com sua responsabilidade na utilização dos laboratórios.
      </p>

      <div class="profiles">
        <article class="profile">
          <div class="profile-icon">♙</div>
          <h3>Aluno</h3>
          <p>
            Utiliza a plataforma para solicitar o uso de computadores
            e acompanhar suas solicitações.
          </p>
          <ul>
            <li>Consultar seus agendamentos.</li>
            <li>Solicitar computadores.</li>
            <li>Acompanhar o status dos pedidos.</li>
          </ul>
        </article>

        <article class="profile">
          <div class="profile-icon">▤</div>
          <h3>Professor</h3>
          <p>
            Pode solicitar a utilização dos laboratórios para
            atividades acadêmicas e acompanhar seus pedidos.
          </p>
          <ul>
            <li>Solicitar laboratórios.</li>
            <li>Consultar suas solicitações.</li>
            <li>Acompanhar aprovações.</li>
          </ul>
        </article>

        <article class="profile">
          <div class="profile-icon">⚙</div>
          <h3>Administrador</h3>
          <p>
            Responsável pelo gerenciamento e controle administrativo
            da plataforma.
          </p>
          <ul>
            <li>Gerenciar usuários.</li>
            <li>Cadastrar e administrar laboratórios.</li>
            <li>Consultar calendário e solicitações.</li>
            <li>Gerenciar aprovações.</li>
          </ul>
        </article>

        <article class="profile">
          <div class="profile-icon">▣</div>
          <h3>Funcionário</h3>
          <p>
            Atua nas atividades administrativas permitidas
            pelo seu perfil.
          </p>
          <ul>
            <li>Consultar usuários.</li>
            <li>Gerenciar laboratórios.</li>
            <li>Consultar solicitações.</li>
          </ul>
        </article>

        <article class="profile">
          <div class="profile-icon">◷</div>
          <h3>Monitor</h3>
          <p>
            Auxilia no acompanhamento das solicitações que
            necessitam de análise fora do expediente.
          </p>
          <ul>
            <li>Acompanhar solicitações extras.</li>
            <li>Realizar decisões permitidas.</li>
            <li>Consultar agendamentos.</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="section" id="agendamento">
      <p class="section-label">Passo a passo</p>
      <h2>Como realizar um agendamento?</h2>

      <p class="section-description">
        Siga as orientações abaixo para solicitar a utilização
        de um laboratório ou computador.
      </p>

      <div class="instructions">
        <div class="instruction-item">
          <div class="instruction-number">1</div>
          <div>
            <h3>Acesse sua conta</h3>
            <p>Entre na plataforma com suas credenciais de usuário.</p>
          </div>
        </div>

        <div class="instruction-item">
          <div class="instruction-number">2</div>
          <div>
            <h3>Escolha a funcionalidade de agendamento</h3>
            <p>
              Utilize a opção correspondente ao seu perfil:
              agendamento de computador ou agendamento de laboratório.
            </p>
          </div>
        </div>

        <div class="instruction-item">
          <div class="instruction-number">3</div>
          <div>
            <h3>Informe os dados da solicitação</h3>
            <p>
              Selecione o laboratório, a data, o período,
              o horário e informe a finalidade da atividade.
            </p>
          </div>
        </div>

        <div class="instruction-item">
          <div class="instruction-number">4</div>
          <div>
            <h3>Envie sua solicitação</h3>
            <p>
              Confira as informações e envie o pedido para análise.
            </p>
          </div>
        </div>

        <div class="instruction-item">
          <div class="instruction-number">5</div>
          <div>
            <h3>Acompanhe o resultado</h3>
            <p>
              Consulte suas solicitações para verificar se o pedido
              está pendente, aprovado ou recusado.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <p class="section-label">Informações importantes</p>
      <h2>Dúvidas frequentes</h2>

      <div class="faq">
        <article class="faq-item">
          <h3>Qualquer pessoa pode criar uma conta?</h3>
          <p>
            O cadastro público da plataforma permite a criação de contas
            para alunos e professores. Outros perfis são administrados
            de acordo com as permissões do sistema.
          </p>
        </article>

        <article class="faq-item">
          <h3>O agendamento é aprovado automaticamente?</h3>
          <p>
            Não. As solicitações são registradas como pendentes
            e passam pelo processo de análise e aprovação correspondente.
          </p>
        </article>

        <article class="faq-item">
          <h3>Como acompanho uma solicitação?</h3>
          <p>
            Após entrar na plataforma, acesse a área de suas solicitações
            para consultar o andamento dos pedidos.
          </p>
        </article>

        <article class="faq-item">
          <h3>Esqueci minha senha. O que devo fazer?</h3>
          <p>
            Entre em contato com o responsável pela administração
            do sistema para obter suporte de acesso.
          </p>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="cta">
        <p class="section-label">Comece agora</p>
        <h2>Pronto para utilizar o sistema?</h2>
        <p>
          Entre na plataforma AgendamentoLabFAP para realizar seu
          cadastro, solicitar agendamentos e acompanhar suas atividades.
        </p>

        <div class="actions" style="justify-content:center;">
          <a class="button button-primary"
             href="https://agendamentolabfap.vercel.app/login">
            Entrar no sistema
          </a>

          <a class="button button-outline"
             href="https://agendamentolabfap.vercel.app/cadastro">
            Criar conta
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <p class="section-label">Área técnica</p>
      <h2>Documentação da API</h2>

      <p class="section-description">
        A API também disponibiliza uma documentação técnica para
        consulta dos endpoints e das operações disponíveis.
      </p>

      <a class="button"
         href="/api-docs"
         style="background:#e5edfa;color:#194681;">
        Consultar documentação técnica
      </a>
    </section>

  </main>

  <footer>
    <div class="container footer-content">
      <span>AgendamentoLabFAP · Sistema de Agendamento de Laboratórios</span>
      <span>Backend desenvolvido com NestJS</span>
    </div>
  </footer>
</body>
</html>`;
  }
}
