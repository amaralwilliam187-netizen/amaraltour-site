const newsSets = [
  [
    ['Estreias', 'Festival anuncia mostra dedicada a diretoras de ficção científica', 'A programação destaca novas vozes, debates sobre efeitos visuais e clássicos restaurados.'],
    ['Streaming', 'Plataformas apostam em bastidores interativos para fãs de franquias', 'Conteúdos extras, watch parties e perfis personalizados aproximam comunidades cinéfilas.'],
    ['Bilheteria', 'Animações familiares impulsionam sessões de fim de semana', 'Salas premium, dublagem e experiências imersivas ajudam a atrair novos públicos.'],
    ['Tecnologia', 'Produções combinam cenários reais com volumes de LED', 'A técnica reduz deslocamentos, acelera pré-visualização e muda a rotina dos sets.']
  ],
  [
    ['Clássicos', 'Restaurações em 4K reacendem interesse por filmes mudos', 'Cinematecas e streamings educativos aproximam novas gerações da origem da linguagem.'],
    ['Oscar', 'Campanhas digitais transformam a temporada de premiações', 'Estúdios usam dados, entrevistas online e eventos globais para ampliar conversas.'],
    ['Quadrinhos', 'Adaptações buscam equilíbrio entre fãs antigos e novos espectadores', 'Roteiros priorizam personagens, humor e universos conectados sem abandonar histórias fechadas.'],
    ['Bastidores', 'Maquiagem prática volta a ganhar destaque em filmes de terror', 'Criaturas físicas e efeitos digitais discretos criam texturas mais tangíveis na tela.']
  ]
];

const comments = [
  { name: 'Lia', text: 'Amo quando o site mistura notícias atuais com história do cinema.' },
  { name: 'Rafa', text: 'Quero listas colaborativas de filmes clássicos para assistir no fim de semana!' }
];
let newsIndex = 0;

function renderNews() {
  const grid = document.querySelector('#news-grid');
  grid.innerHTML = newsSets[newsIndex].map(([tag, title, text]) => `
    <article class="news-card">
      <span class="tag">${tag}</span>
      <h3>${title}</h3>
      <p>${text}</p>
    </article>
  `).join('');
  document.querySelector('#last-update').textContent = `Última atualização: ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

function renderComments() {
  document.querySelector('#comments').innerHTML = comments.map(comment => `
    <div class="comment"><strong>${comment.name}</strong><p>${comment.text}</p></div>
  `).join('');
}

document.querySelector('#refresh-news').addEventListener('click', () => {
  newsIndex = (newsIndex + 1) % newsSets.length;
  renderNews();
});

document.querySelector('#comment-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#comment-input');
  if (!input.value.trim()) return;
  comments.unshift({ name: 'Você', text: input.value.trim().replace(/[<>]/g, '') });
  input.value = '';
  renderComments();
});

document.querySelector('#signup-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#signup-note').textContent = 'Conta de demonstração criada! Em produção, confirme o e-mail e ative 2FA.';
});

document.querySelector('.menu-toggle').addEventListener('click', event => {
  const links = document.querySelector('#nav-links');
  const isOpen = links.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});

renderNews();
renderComments();
setInterval(() => {
  newsIndex = (newsIndex + 1) % newsSets.length;
  renderNews();
}, 45000);
