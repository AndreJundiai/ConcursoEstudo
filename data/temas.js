// Temas dos editais de TI da Fuvest (Técnico de Informática, Analista de Sistemas/TI da USP).
// Pesos calibrados pela prova REAL de Técnico de Informática USP 2025 (RH 061/2025): redes, SO, matemática e
// português dominaram; BD, programação, engenharia de software e web NÃO foram cobrados (peso 1 — suba para Analista).
window.TEMAS = [
  { id: 'redes', nome: 'Redes de Computadores', peso: 3 },
  { id: 'so',    nome: 'Sistemas Operacionais (Linux/Windows)', peso: 3 },
  { id: 'rl',    nome: 'Matemática e Raciocínio Lógico', peso: 3 },
  { id: 'pt',    nome: 'Língua Portuguesa', peso: 3 },
  { id: 'office', nome: 'Informática Básica (Office 365)', peso: 2 },
  { id: 'hw',    nome: 'Hardware, Manutenção e Suporte', peso: 2 },
  { id: 'gov',   nome: 'ITIL, Chamados e Nuvem', peso: 2 },
  { id: 'lgpd',  nome: 'LGPD e Marco Civil', peso: 2 },
  { id: 'elet',  nome: 'Eletricidade Básica', peso: 2 },
  { id: 'usp',   nome: 'Legislação USP e Atualidades', peso: 2 },
  { id: 'seg',   nome: 'Segurança da Informação', peso: 1 },
  { id: 'bd',    nome: 'Banco de Dados e SQL', peso: 1 },
  { id: 'prog',  nome: 'Algoritmos e Programação', peso: 1 },
  { id: 'es',    nome: 'Engenharia de Software e Ágil', peso: 1 },
  { id: 'web',   nome: 'Desenvolvimento Web', peso: 1 }
];

// Resumos rápidos ("o que mais cai") por tema. HTML confiável, escrito à mão.
window.RESUMOS = {

  office: `
<h3>Word</h3>
<ul><li><b>Sumário automático</b>: aplique os estilos <b>Título 1, Título 2, Título 3</b> e use Referências → Sumário. Os mesmos estilos alimentam o Painel de Navegação.</li>
<li>Quebra de página: Ctrl+Enter. Controlar alterações: guia Revisão.</li></ul>
<h3>Excel</h3>
<ul><li>Datas são números seriais (1 = 1 dia): dias entre datas = <code>=B2-A2</code>. <code>DATADIF(início;fim;"d")</code> também existe (o nome não é “DIFDATAS”).</li>
<li>Separador de argumentos no Excel em português: <b>;</b> · Referência absoluta: <code>$A$1</code> (F4 alterna).</li>
<li>Funções que mais caem: SOMA, MÉDIA, SE, CONT.SE, SOMASE, PROCV/PROCX, HOJE, AGORA, CONCATENAR, ARRED.</li></ul>
<h3>PowerPoint</h3>
<ul><li>Reordenar animações: Animações → <b>Painel de Animação</b> (arrastar ou Mover para Frente/Trás). Transições são efeitos <i>entre</i> slides.</li></ul>
<h3>Office 365 na nuvem</h3>
<ul><li><b>Coautoria</b>: várias pessoas editando ao mesmo tempo um arquivo salvo no <b>OneDrive ou SharePoint</b>, com permissão de edição. Funciona no navegador, com fórmulas e gráficos.</li>
<li>Compartilhar por link mantém o formato original (não vira PDF).</li></ul>`,

  usp: `
<h3>O que a prova de 2025 cobrou</h3>
<ul><li><b>Controlador-Geral</b>: escolhido pelo Reitor e aprovado pelo Conselho Universitário (Q19).</li>
<li><b>Comissão de Legislação e Recursos (CLR)</b>: no recurso contra indeferimento de inscrição em concurso docente, depois do juízo de retratação da Congregação e da Procuradoria Geral, a decisão da CLR é <b>definitiva</b> (Q20).</li>
<li><b>Escola, Faculdade, Instituto</b>: denominações equivalentes; <b>não há hierarquia</b> entre as Unidades (Q21).</li></ul>
<h3>Estrutura geral</h3>
<ul><li><b>Conselho Universitário (Co)</b>: órgão máximo deliberativo da USP. <b>Reitor</b>: dirige a Universidade.</li>
<li><b>Congregação</b>: órgão máximo de cada Unidade; o Diretor dirige a Unidade.</li></ul>
<p class="dica">Leia o Estatuto e o Regimento Geral da USP indicados no edital: a banca cobra detalhes literais (quem escolhe, quem aprova, se cabe recurso).</p>
<h3>Atualidades</h3>
<p>Caem fatos culturais e políticos dos meses anteriores à prova (em 2025: Ana Maria Gonçalves na ABL e “Um Defeito de Cor”, falas de Pepe Mujica, celulares nas escolas). Leia um resumo de notícias por semana.</p>`,

  elet: `
<h3>Fórmulas que a prova usou</h3>
<ul><li><b>Potência</b>: P = V·I = R·I² = V²/R (watts).</li>
<li><b>Energia</b>: E = P·t. Em kWh: P (kW) × horas. Ex.: 120 V × 2 A = 240 W = 0,24 kW; × 10 h × 30 dias = 72 kWh/mês.</li>
<li><b>Lei de Ohm</b>: V = R·I.</li>
<li><b>Resistência de um fio</b>: R = ρ·L/A, A = π·r² (use o <b>raio</b>; diâmetro 2 mm → r = 10⁻³ m).</li>
<li><b>Lei de Coulomb</b>: F = k·Q1·Q2/d², k ≈ 9×10⁹ N·m²/C².</li>
<li>Série: R = R1 + R2; corrente igual. Paralelo: 1/R = 1/R1 + 1/R2; tensão igual.</li></ul>
<h3>Cargas e fator de potência</h3>
<ul><li>Resistivas: fornos, aquecedores, chuveiros. Indutivas: motores, compressores, transformadores. Capacitivas: bancos de capacitores.</li>
<li>Bancos de capacitores compensam cargas indutivas e elevam o fator de potência.</li></ul>
<h3>Instalações</h3>
<p>Cabos de dados blindados (STP/FTP), dutos de energia separados dos de dados, aterramento em todos os pontos (prova 2025, Q50).</p>`,
  redes: `
<h3>Modelo OSI × TCP/IP</h3>
<table><tr><th>OSI</th><th>Exemplos</th><th>PDU</th></tr>
<tr><td>7 Aplicação</td><td>HTTP, DNS, SMTP, FTP, SSH</td><td>Dados</td></tr>
<tr><td>6 Apresentação</td><td>TLS (cifra), codificação</td><td>Dados</td></tr>
<tr><td>5 Sessão</td><td>controle de diálogo</td><td>Dados</td></tr>
<tr><td>4 Transporte</td><td>TCP, UDP (portas)</td><td>Segmento</td></tr>
<tr><td>3 Rede</td><td>IP, ICMP, roteadores</td><td>Pacote</td></tr>
<tr><td>2 Enlace</td><td>Ethernet, MAC, switches, ARP*</td><td>Quadro</td></tr>
<tr><td>1 Física</td><td>cabos, hubs, sinais</td><td>Bit</td></tr></table>
<p>Mnemônico (de baixo p/ cima): <b>F</b>ísica, <b>E</b>nlace, <b>R</b>ede, <b>T</b>ransporte, <b>S</b>essão, <b>A</b>presentação, <b>A</b>plicação.</p>
<h3>Portas que mais caem</h3>
<p>20/21 FTP · 22 SSH · 23 Telnet · 25 SMTP · 53 DNS · 67/68 DHCP · 80 HTTP · 110 POP3 · 143 IMAP · 161 SNMP · 443 HTTPS · 3389 RDP · 3306 MySQL · 5432 PostgreSQL</p>
<h3>TCP × UDP</h3>
<ul><li><b>TCP</b>: orientado a conexão (handshake SYN → SYN-ACK → ACK), confiável, ordenado, controle de fluxo/congestionamento.</li>
<li><b>UDP</b>: sem conexão, sem garantia de entrega, baixa latência (DNS, VoIP, streaming, DHCP).</li></ul>
<h3>Sub-redes (IPv4)</h3>
<ul><li>Hosts utilizáveis = 2<sup>(32−prefixo)</sup> − 2. Ex.: /24 → 254; /26 → 62; /30 → 2.</li>
<li>Tamanho do bloco = 256 − valor do octeto da máscara. /26 → máscara 255.255.255.192 → bloco 64.</li>
<li>Rede = maior múltiplo do bloco ≤ endereço; Broadcast = próxima rede − 1.</li>
<li>Privados (RFC 1918): 10.0.0.0/8 · 172.16.0.0/12 (172.16–172.31) · 192.168.0.0/16. Loopback 127.0.0.0/8.</li>
<li>IPv4 = 32 bits; IPv6 = 128 bits (8 grupos hexadecimais de 16 bits).</li></ul>
<h3>Equipamentos</h3>
<ul><li><b>Hub</b> (camada 1): um único domínio de colisão.</li>
<li><b>Switch</b> (camada 2): cada porta é um domínio de colisão; usa tabela MAC.</li>
<li><b>Roteador</b> (camada 3): separa domínios de broadcast; encaminha por IP.</li></ul>
<h3>Protocolos-chave</h3>
<ul><li><b>DNS</b>: nome → IP. <b>ARP</b>: IP → MAC. <b>DHCP</b>: configuração automática (DORA: Discover, Offer, Request, Acknowledge).</li>
<li><b>ICMP</b>: mensagens de controle (ping, traceroute). <b>NAT</b>: traduz IPs privados ↔ públicos.</li></ul>`,

  so: `
<h3>Processos e threads</h3>
<ul><li>Processo = programa em execução, com espaço de endereçamento próprio.</li>
<li>Threads do mesmo processo compartilham memória (código, dados, arquivos abertos), mas têm pilha e registradores próprios.</li>
<li>Estados: novo → pronto ↔ executando → bloqueado (espera) → pronto; terminado.</li></ul>
<h3>Escalonamento</h3>
<ul><li><b>FCFS/FIFO</b>: ordem de chegada (não preemptivo).</li>
<li><b>SJF</b>: menor job primeiro (minimiza tempo médio de espera; risco de starvation).</li>
<li><b>Round Robin</b>: fatia de tempo (quantum) circular, preemptivo.</li>
<li><b>Prioridade</b>: pode causar starvation → solução: <i>aging</i>.</li></ul>
<h3>Deadlock — condições de Coffman (todas simultâneas)</h3>
<p>Exclusão mútua · Posse e espera · Não preempção · Espera circular.</p>
<h3>Memória</h3>
<ul><li>Paginação: memória dividida em páginas (lógicas) e quadros/frames (físicos).</li>
<li><b>Page fault</b>: página acessada não está na RAM → SO busca no disco.</li>
<li>Thrashing: excesso de page faults, sistema passa mais tempo paginando que executando.</li></ul>
<h3>Linux essencial</h3>
<ul><li><code>chmod 754</code> → rwx r-x r-- (r=4, w=2, x=1; dono/grupo/outros).</li>
<li><code>ls -l</code>, <code>cd</code>, <code>pwd</code>, <code>cp</code>, <code>mv</code>, <code>rm -r</code>, <code>mkdir</code>, <code>cat</code>, <code>grep</code>, <code>find</code>, <code>ps</code>, <code>top</code>, <code>kill</code>, <code>chown</code>, <code>df</code>, <code>du</code>, <code>tar</code>, <code>sudo</code>.</li>
<li>Diretórios: <code>/etc</code> configs · <code>/home</code> usuários · <code>/var/log</code> logs · <code>/bin</code>, <code>/usr/bin</code> binários · <code>/tmp</code> temporários · <code>/root</code> home do root.</li>
<li>Redirecionamento: <code>&gt;</code> sobrescreve, <code>&gt;&gt;</code> anexa, <code>|</code> pipe, <code>2&gt;</code> erro padrão.</li></ul>`,

  bd: `
<h3>SQL — categorias</h3>
<ul><li><b>DDL</b>: CREATE, ALTER, DROP, TRUNCATE.</li>
<li><b>DML</b>: SELECT*, INSERT, UPDATE, DELETE. (*às vezes classificado como DQL)</li>
<li><b>DCL</b>: GRANT, REVOKE. <b>DTL/TCL</b>: COMMIT, ROLLBACK, SAVEPOINT.</li></ul>
<h3>Ordem lógica do SELECT</h3>
<p>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY (→ LIMIT).</p>
<ul><li><b>WHERE</b> filtra linhas antes do agrupamento; <b>HAVING</b> filtra grupos (permite funções de agregação).</li>
<li><code>COUNT(*)</code> conta linhas; <code>COUNT(coluna)</code> ignora NULL.</li>
<li>Teste de nulo: <code>IS NULL</code> (nunca <code>= NULL</code>).</li></ul>
<h3>JOINs</h3>
<ul><li><b>INNER</b>: só correspondências. <b>LEFT</b>: todas da esquerda + correspondências (NULL se não houver).</li>
<li><b>RIGHT</b>: espelho do LEFT. <b>FULL OUTER</b>: todas de ambos. <b>CROSS</b>: produto cartesiano.</li></ul>
<h3>Normalização</h3>
<ul><li><b>1FN</b>: atributos atômicos, sem grupos repetidos.</li>
<li><b>2FN</b>: 1FN + sem dependência parcial da chave composta.</li>
<li><b>3FN</b>: 2FN + sem dependência transitiva (não-chave dependendo de não-chave).</li>
<li><b>FNBC</b>: todo determinante é chave candidata.</li></ul>
<h3>Transações — ACID</h3>
<p><b>A</b>tomicidade (tudo ou nada) · <b>C</b>onsistência (regras preservadas) · <b>I</b>solamento (transações concorrentes não interferem) · <b>D</b>urabilidade (commit persiste).</p>
<h3>Chaves</h3>
<ul><li>Primária: única e não nula. Estrangeira: garante integridade referencial. Candidata: poderia ser primária.</li>
<li>Índices aceleram buscas, mas oneram INSERT/UPDATE/DELETE e ocupam espaço.</li></ul>`,

  prog: `
<h3>Complexidade (Big-O)</h3>
<table><tr><th>Algoritmo</th><th>Melhor</th><th>Médio</th><th>Pior</th></tr>
<tr><td>Busca linear</td><td>O(1)</td><td>O(n)</td><td>O(n)</td></tr>
<tr><td>Busca binária (vetor ordenado)</td><td>O(1)</td><td>O(log n)</td><td>O(log n)</td></tr>
<tr><td>Bubble / Insertion / Selection</td><td>O(n)* / O(n)* / O(n²)</td><td>O(n²)</td><td>O(n²)</td></tr>
<tr><td>Merge sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td></tr>
<tr><td>Quick sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td></tr>
<tr><td>Heap sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td></tr></table>
<p>*com vetor já ordenado e implementação otimizada.</p>
<h3>Estruturas de dados</h3>
<ul><li><b>Pilha</b>: LIFO (push/pop). Usos: chamadas recursivas, desfazer, avaliação de expressões.</li>
<li><b>Fila</b>: FIFO (enqueue/dequeue). Usos: escalonamento, buffers, BFS.</li>
<li><b>Árvore binária de busca</b>: esquerda &lt; nó &lt; direita; percurso em-ordem gera sequência ordenada.</li>
<li>Percursos: pré-ordem (R,E,D), em-ordem (E,R,D), pós-ordem (E,D,R).</li>
<li><b>Tabela hash</b>: acesso médio O(1); colisões tratadas por encadeamento ou endereçamento aberto.</li></ul>
<h3>POO — pilares</h3>
<ul><li><b>Encapsulamento</b>: esconder estado interno; acesso via métodos.</li>
<li><b>Herança</b>: subclasse reaproveita a superclasse ("é um").</li>
<li><b>Polimorfismo</b>: mesma interface, comportamentos diferentes (sobrescrita/override; sobrecarga/overload).</li>
<li><b>Abstração</b>: modelar apenas o essencial; classes abstratas/interfaces.</li></ul>
<h3>Dica de prova: teste de mesa</h3>
<p>Para questões de "qual a saída", monte uma tabela com uma coluna por variável e uma linha por iteração. Não faça de cabeça.</p>`,

  es: `
<h3>Scrum (Guia 2020)</h3>
<ul><li>Responsabilidades: <b>Product Owner</b> (maximiza valor, gerencia o Product Backlog), <b>Scrum Master</b> (eficácia do time, remove impedimentos), <b>Developers</b>.</li>
<li>Eventos: Sprint (≤ 1 mês), Sprint Planning (≤ 8h), Daily Scrum (15 min), Sprint Review (≤ 4h), Retrospectiva (≤ 3h) — limites para sprint de 1 mês.</li>
<li>Artefatos e compromissos: Product Backlog → Meta do Produto; Sprint Backlog → Meta da Sprint; Incremento → Definição de Pronto.</li></ul>
<h3>Outros modelos</h3>
<ul><li><b>Cascata</b>: fases sequenciais, requisitos estáveis, pouca flexibilidade a mudanças.</li>
<li><b>Espiral</b>: iterativo com foco em análise de riscos.</li>
<li><b>Kanban</b>: fluxo contínuo, quadro visual, limite de WIP (trabalho em progresso).</li>
<li><b>XP</b>: programação em par, TDD, integração contínua, refatoração.</li></ul>
<h3>Requisitos</h3>
<ul><li>Funcional: o que o sistema faz. Não funcional: como (desempenho, segurança, usabilidade, disponibilidade).</li></ul>
<h3>Testes</h3>
<ul><li><b>Caixa-preta</b>: baseado em entradas/saídas (requisitos), sem ver o código.</li>
<li><b>Caixa-branca</b>: baseado na estrutura interna (cobertura de caminhos/ramos).</li>
<li>Níveis: unidade → integração → sistema → aceitação. Regressão: verifica se mudanças quebraram o que funcionava.</li></ul>
<h3>UML</h3>
<ul><li>Estruturais: classes, objetos, componentes, implantação, pacotes.</li>
<li>Comportamentais: casos de uso, atividades, estados, sequência, comunicação.</li></ul>
<h3>Git</h3>
<p><code>clone</code>, <code>add</code>, <code>commit</code>, <code>push</code>, <code>pull</code> (= fetch + merge), <code>branch</code>, <code>checkout -b</code>/<code>switch -c</code>, <code>merge</code>, <code>rebase</code>, <code>status</code>, <code>log</code>.</p>`,

  seg: `
<h3>Pilares (tríade CID)</h3>
<ul><li><b>Confidencialidade</b>: só autorizados acessam (criptografia, controle de acesso).</li>
<li><b>Integridade</b>: informação não alterada indevidamente (hash, assinatura).</li>
<li><b>Disponibilidade</b>: acessível quando necessário (redundância, backup; atacada por DoS/DDoS).</li>
<li>Extras: autenticidade, não repúdio (irretratabilidade).</li></ul>
<h3>Criptografia</h3>
<ul><li><b>Simétrica</b> (mesma chave): AES, DES, 3DES, ChaCha20. Rápida; problema: distribuir a chave.</li>
<li><b>Assimétrica</b> (par de chaves): RSA, ECC, Diffie-Hellman (troca de chaves).</li>
<li>Sigilo: cifra com a <b>pública do destinatário</b>, decifra com a privada dele.</li>
<li>Assinatura digital: assina com a <b>privada do remetente</b>, verifica com a pública dele → autenticidade, integridade, não repúdio.</li>
<li><b>Hash</b> (SHA-256, SHA-3; MD5/SHA-1 obsoletos): tamanho fixo, unidirecional → integridade.</li></ul>
<h3>Ameaças</h3>
<ul><li>Phishing (engenharia social por mensagens falsas) · Ransomware (sequestra dados com cifra) · Worm (se propaga sozinho) · Vírus (precisa de hospedeiro) · Trojan (disfarçado de legítimo) · Spyware · Keylogger · Rootkit (esconde presença) · Backdoor.</li>
<li>Web: SQL Injection, XSS, CSRF. Rede: DoS/DDoS, Man-in-the-Middle, spoofing.</li></ul>
<h3>Defesas</h3>
<ul><li>Firewall (filtra tráfego por regras) · IDS (detecta e alerta) · IPS (detecta e bloqueia) · VPN (túnel cifrado) · MFA (algo que sabe/tem/é).</li>
<li>Backup: <b>completo</b>; <b>incremental</b> (desde o último backup de qualquer tipo — restauração precisa do completo + todos incrementais); <b>diferencial</b> (desde o último completo — restauração precisa do completo + último diferencial). Regra 3-2-1.</li></ul>`,

  web: `
<h3>HTTP</h3>
<ul><li>Métodos: GET (ler), POST (criar), PUT (substituir), PATCH (alterar parcial), DELETE.</li>
<li>Idempotentes: GET, PUT, DELETE (e HEAD, OPTIONS). POST não é idempotente.</li>
<li>Status: 1xx informativo · 2xx sucesso (200 OK, 201 Created, 204 No Content) · 3xx redirecionamento (301 permanente, 302 temporário, 304 Not Modified) · 4xx erro do cliente (400, 401 não autenticado, 403 proibido, 404 não encontrado) · 5xx erro do servidor (500, 502, 503).</li>
<li>HTTP é <b>sem estado</b> (stateless): sessões via cookies/tokens.</li></ul>
<h3>REST</h3>
<p>Cliente-servidor, sem estado, cacheável, interface uniforme (recursos identificados por URI), sistema em camadas. Formato comum: JSON.</p>
<h3>HTML/CSS/JS</h3>
<ul><li>HTML semântico: <code>&lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;article&gt; &lt;section&gt; &lt;aside&gt; &lt;footer&gt;</code>.</li>
<li>CSS seletores: <code>#id</code>, <code>.classe</code>, <code>elemento</code>, <code>a b</code> (descendente), <code>a &gt; b</code> (filho direto). Especificidade: inline &gt; id &gt; classe &gt; elemento.</li>
<li>Box model: content + padding + border + margin.</li>
<li>JS: <code>===</code> compara valor e tipo; <code>==</code> faz coerção. <code>let</code>/<code>const</code> têm escopo de bloco; <code>var</code>, de função.</li></ul>`,

  hw: `
<h3>Unidades e bases</h3>
<ul><li>1 byte = 8 bits. 1 KiB = 1024 bytes (KB no SI = 1000).</li>
<li>Binário → decimal: some potências de 2. 101101₂ = 32+8+4+1 = 45.</li>
<li>Hex: cada dígito = 4 bits. 0x2F = 2·16 + 15 = 47 = 0010 1111₂.</li>
<li>Complemento de dois (8 bits): faixa −128 a 127; −1 = 11111111.</li></ul>
<h3>Hierarquia de memória (rápida → lenta)</h3>
<p>Registradores → Cache (L1, L2, L3) → RAM → SSD → HD → fita/backup. Quanto mais rápida, mais cara e menor.</p>
<ul><li>RAM é volátil; ROM/flash não voláteis.</li>
<li>Princípio da localidade (temporal e espacial) justifica a cache.</li></ul>
<h3>RAID</h3>
<ul><li><b>RAID 0</b>: striping, desempenho, sem redundância (mín. 2 discos).</li>
<li><b>RAID 1</b>: espelhamento (mín. 2).</li>
<li><b>RAID 5</b>: striping com paridade distribuída, tolera 1 falha (mín. 3).</li>
<li><b>RAID 6</b>: paridade dupla, tolera 2 falhas (mín. 4).</li>
<li><b>RAID 10</b>: espelhamento + striping (mín. 4).</li></ul>
<h3>CPU</h3>
<p>ULA (operações aritméticas/lógicas), Unidade de Controle, registradores (PC aponta a próxima instrução). Ciclo: busca → decodificação → execução. Pipeline aumenta a vazão.</p>`,

  gov: `
<h3>ITIL 4</h3>
<ul><li><b>Gerenciamento de incidentes</b>: restaurar a operação normal do serviço o mais rápido possível.</li>
<li><b>Gerenciamento de problemas</b>: identificar causas (raiz) de incidentes e reduzir sua recorrência. Erro conhecido = problema com causa diagnosticada.</li>
<li><b>Gerenciamento de mudanças</b> (habilitação de mudanças): maximizar mudanças bem-sucedidas avaliando riscos.</li>
<li><b>Central de serviço</b> (service desk): ponto único de contato com usuários.</li>
<li>SLA = acordo de nível de serviço (provedor × cliente). OLA = acordo interno. Contrato de apoio (UC) = com fornecedor externo.</li>
<li>Sistema de Valor de Serviço (SVS) e 7 princípios orientadores (ex.: foque no valor; comece onde você está; progrida iterativamente com feedback).</li></ul>
<h3>COBIT</h3>
<p>Framework de governança e gestão de TI corporativa; separa <b>governança</b> (avaliar, direcionar, monitorar) de <b>gestão</b> (planejar, construir, executar, monitorar).</p>
<h3>Nuvem</h3>
<ul><li><b>IaaS</b>: infraestrutura (VMs, rede, armazenamento) — ex.: máquinas virtuais em nuvem.</li>
<li><b>PaaS</b>: plataforma para implantar aplicações sem gerenciar SO.</li>
<li><b>SaaS</b>: software pronto pelo navegador — ex.: webmail, suítes de escritório on-line.</li>
<li>Modelos de implantação: pública, privada, híbrida, comunitária.</li></ul>
<h3>Virtualização</h3>
<ul><li>Hipervisor tipo 1 (bare metal): roda direto no hardware (ex.: VMware ESXi, Hyper-V, Xen).</li>
<li>Tipo 2 (hospedado): roda sobre um SO (ex.: VirtualBox, VMware Workstation).</li>
<li>Contêineres (Docker) compartilham o kernel do host — mais leves que VMs.</li></ul>`,

  lgpd: `
<h3>LGPD — Lei nº 13.709/2018</h3>
<ul><li><b>Dado pessoal</b>: informação relacionada a pessoa natural identificada ou identificável.</li>
<li><b>Dado pessoal sensível</b>: origem racial/étnica, convicção religiosa, opinião política, filiação sindical ou a organização religiosa/filosófica/política, dado referente à saúde ou à vida sexual, dado genético ou biométrico.</li>
<li><b>Dado anonimizado</b>: não permite identificar o titular — em regra fora do escopo da lei.</li></ul>
<h3>Agentes</h3>
<ul><li><b>Titular</b>: pessoa a quem os dados se referem.</li>
<li><b>Controlador</b>: toma as decisões sobre o tratamento.</li>
<li><b>Operador</b>: realiza o tratamento em nome do controlador.</li>
<li><b>Encarregado</b> (DPO): canal de comunicação entre controlador, titulares e a ANPD.</li>
<li><b>ANPD</b>: Autoridade Nacional de Proteção de Dados, fiscaliza e aplica sanções.</li></ul>
<h3>Bases legais (art. 7º) — o consentimento é apenas uma delas</h3>
<p>Consentimento; obrigação legal ou regulatória; execução de políticas públicas pela administração pública; estudos por órgão de pesquisa; execução de contrato; exercício regular de direitos; proteção da vida; tutela da saúde; legítimo interesse; proteção do crédito.</p>
<h3>Princípios (art. 6º)</h3>
<p>Finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas.</p>
<h3>Sanções</h3>
<p>Advertência; multa simples de até 2% do faturamento, limitada a R$ 50 milhões por infração; multa diária; publicização; bloqueio e eliminação dos dados; entre outras.</p>`,

  rl: `
<h3>Lógica proposicional</h3>
<ul><li>¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q (De Morgan).</li>
<li>p → q é falsa só quando p é V e q é F. Equivalente: ¬p ∨ q.</li>
<li>Contrapositiva: p → q ≡ ¬q → ¬p. (Recíproca q → p e inversa ¬p → ¬q NÃO são equivalentes.)</li>
<li>Negação de p → q: p ∧ ¬q.</li>
<li>p ↔ q é V quando p e q têm o mesmo valor.</li></ul>
<h3>Quantificadores</h3>
<ul><li>¬(Todo A é B) ≡ Algum A não é B.</li>
<li>¬(Algum A é B) ≡ Nenhum A é B.</li></ul>
<h3>Matemática básica</h3>
<ul><li>Aumentos/descontos sucessivos multiplicam: +10% e −10% → 1,1 × 0,9 = 0,99 (−1%).</li>
<li>Permutação com repetição: n! / (a!·b!...). Combinação: C(n,k) = n! / (k!(n−k)!).</li>
<li>Probabilidade = casos favoráveis / casos possíveis.</li></ul>`,

  pt: `
<h3>Crase</h3>
<ul><li>Ocorre na fusão da preposição "a" com o artigo "a": "Vou <b>à</b> reunião" (vou a + a reunião).</li>
<li>Não ocorre antes de verbo, de palavra masculina (em regra), de pronomes pessoais e da maioria dos indefinidos.</li>
<li>Dica: troque por palavra masculina — se virar "ao", há crase ("Vou ao encontro" → "Vou à reunião").</li></ul>
<h3>Concordância</h3>
<ul><li>"Haver" no sentido de existir é impessoal: "<b>Havia</b> muitos erros" (nunca "haviam").</li>
<li>"Fazer" indicando tempo é impessoal: "<b>Faz</b> dois anos".</li>
<li>Voz passiva sintética: "<b>Vendem-se</b> casas" (o verbo concorda com "casas").</li></ul>
<h3>Regência e colocação</h3>
<ul><li>"Assistir" (ver) pede "a": "assisti <b>ao</b> filme". "Preferir" algo <b>a</b> algo (não "do que").</li>
<li>Palavras atrativas (não, nunca, que, pronomes relativos) puxam a próclise: "Não <b>me</b> disse".</li></ul>
<h3>Interpretação</h3>
<p>Na Fuvest, leia o enunciado primeiro, depois o texto, sublinhando conectivos (mas, portanto, embora) — eles indicam a relação lógica que a questão costuma cobrar.</p>`
};
