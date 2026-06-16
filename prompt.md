Crie uma landing page completa para um SaaS chamado **Vynto**, sistema de gestão para clínicas veterinárias.

## Stack obrigatória
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Sem backend, sem autenticação, sem banco de dados
- Página estática/marketing apenas

## Identidade Visual
- Nome: Vynto
- Tagline: "Gestão completa para sua clínica veterinária"
- Paleta: azul-petróleo (#0F4C75) como cor primária, verde (#27AE60) como cor de destaque, fundo branco/cinza claro neutro
- Tipografia: Inter (Google Fonts)
- Visual: moderno, limpo, profissional, transmite confiança e saúde animal
- Logo: texto "Vynto" em bold com um ícone simples de pata ou cruz veterinária ao lado (SVG inline)

## Estrutura da página (single page, scroll contínuo)

### 1. Navbar fixa
- Logo Vynto à esquerda
- Links: Funcionalidades | Preços | Contato
- Botão CTA: "Testar grátis" → abre WhatsApp (href="https://wa.me/5543999999999")
- Mobile: menu hamburger responsivo

### 2. Hero
- Headline grande: "Sua clínica veterinária organizada do jeito certo"
- Subheadline: "Agenda, prontuário, lembretes automáticos no WhatsApp e muito mais. Tudo em um sistema simples, feito para clínicas como a sua."
- 2 botões: "Testar grátis por 30 dias" (primário) e "Ver como funciona" (secundário, scroll suave para #funcionalidades)
- Mockup do sistema: div estilizado simulando um dashboard (não precisa de imagem real — crie um card/UI mockup com Tailwind mostrando agenda e indicadores fake)
- Badge: "Sem cartão de crédito · Sem contrato · Cancele quando quiser"

### 3. Seção Problema (fundo levemente colorido)
- Título: "Reconhece alguma dessas situações?"
- 3 cards lado a lado com ícone + título + descrição:
  1. 📅 "Agenda bagunçada" — "Consultas anotadas em caderno, WhatsApp e planilha ao mesmo tempo. Sempre falta ou sobra horário."
  2. 📋 "Histórico perdido" — "Na hora da consulta, o histórico do pet não está disponível. Você depende da memória ou do papel."
  3. 🔔 "Tutor que esquece" — "Sem lembrete automático, o tutor falta à consulta ou atrasa a vacina. Você perde tempo e receita."

### 4. Seção Solução
- Título: "O Vynto resolve tudo isso"
- Subtítulo: "Um sistema completo, fácil de usar, que funciona no computador, tablet e celular."
- Layout: imagem/mockup à esquerda (div estilizado simulando tela do sistema) + lista de benefícios à direita
- Benefícios:
  - ✅ Agenda digital com visualização por dia e semana
  - ✅ Prontuário eletrônico completo com histórico do animal
  - ✅ Lembretes automáticos via WhatsApp para tutores
  - ✅ Controle de estoque com alertas de baixo nível
  - ✅ Financeiro: pagamentos, inadimplência e resumo mensal
  - ✅ Dashboard com indicadores em tempo real

### 5. Seção Funcionalidades (id="funcionalidades")
- Título: "Tudo que sua clínica precisa"
- Grid 3x2 de cards com ícone SVG + título + descrição curta:
  1. Agenda Digital — Calendário visual por dia/semana. Novo agendamento em segundos.
  2. Prontuário Eletrônico — Histórico completo: vacinas, exames, diagnósticos, prescrições.
  3. Lembretes WhatsApp — Mensagem automática 24h antes da consulta e ao vencer vacina.
  4. Gestão de Estoque — Controle de medicamentos e produtos com alerta de reposição.
  5. Controle Financeiro — Registro de pagamentos, inadimplência e faturamento mensal.
  6. Multi-usuário — Acesso para veterinários, recepção e admin com permissões separadas.

### 6. Seção Preços (id="precos")
- Título: "Planos simples e transparentes"
- Subtítulo: "Comece grátis por 30 dias. Sem cartão de crédito."
- 2 cards de plano lado a lado (Profissional em destaque):

**Essencial — R$ 97/mês**
- Agenda digital
- Prontuário eletrônico
- Cadastro de pacientes
- Até 3 usuários
- Suporte por e-mail
- Botão: "Começar teste grátis"

**Profissional — R$ 197/mês** (badge "Mais popular")
- Tudo do Essencial
- Lembretes automáticos WhatsApp
- Controle de estoque
- Módulo financeiro completo
- Usuários ilimitados
- Suporte via WhatsApp prioritário
- Botão: "Começar teste grátis"

- Abaixo dos cards: "Dúvidas sobre qual plano escolher? Fale com a gente no WhatsApp →"

### 7. Seção Como funciona
- Título: "Começar é simples"
- 4 passos numerados em linha horizontal:
  1. "Fale com a gente" — Entre em contato pelo WhatsApp
  2. "Configuramos juntos" — Setup de 30 minutos com seus dados
  3. "Treine sua equipe" — Treinamento incluído, presencial ou online
  4. "Use e aproveite" — 30 dias grátis para testar sem risco

### 8. CTA Final
- Fundo azul-petróleo (#0F4C75)
- Título branco: "Pronto para organizar sua clínica?"
- Subtítulo: "30 dias grátis. Sem burocracia. Cancele quando quiser."
- Botão grande branco: "Falar no WhatsApp agora" → href="https://wa.me/5543999999999"
- Ícone do WhatsApp ao lado do texto do botão

### 9. Footer
- Logo Vynto
- Links: Funcionalidades | Preços | Contato | Política de Privacidade
- Contato: contato@vynto.app | WhatsApp: (43) 9 9999-9999
- "© 2026 Vynto. Todos os direitos reservados."
- "CNPJ: [a definir]"

## Requisitos técnicos
- 100% responsivo (mobile-first)
- Scroll suave entre seções (scroll-behavior: smooth)
- Animações sutis de entrada (fade-in ao scrollar — use Intersection Observer ou CSS animation simples)
- Todos os botões de CTA abrem WhatsApp (wa.me/5543999999999) em nova aba
- SEO básico: meta title, description, og:tags no layout.tsx
- Sem dependências de imagens externas — use apenas SVGs inline e divs estilizados como mockups
- Performance: zero JavaScript desnecessário, carregamento rápido