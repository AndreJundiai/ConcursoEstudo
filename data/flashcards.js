// Flashcards de memorização (frente → verso). Revisados com repetição espaçada.
window.FLASHCARDS = [
  // Redes
  { id: 'fc-redes-01', tema: 'redes', f: 'Camadas OSI (1 → 7)', v: 'Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação' },
  { id: 'fc-redes-02', tema: 'redes', f: 'Portas: SSH, SMTP, DNS, HTTP, HTTPS, RDP', v: '22, 25, 53, 80, 443, 3389' },
  { id: 'fc-redes-03', tema: 'redes', f: 'Portas: FTP, Telnet, POP3, IMAP, SNMP', v: '20/21, 23, 110, 143, 161' },
  { id: 'fc-redes-04', tema: 'redes', f: 'Faixas IPv4 privadas (RFC 1918)', v: '10.0.0.0/8 · 172.16.0.0/12 (até 172.31) · 192.168.0.0/16' },
  { id: 'fc-redes-05', tema: 'redes', f: 'Fórmula de hosts utilizáveis em uma sub-rede', v: '2^(32 − prefixo) − 2' },
  { id: 'fc-redes-06', tema: 'redes', f: 'Máscaras: /25, /26, /27, /28, /29, /30', v: '.128, .192, .224, .240, .248, .252 (blocos 128, 64, 32, 16, 8, 4)' },
  { id: 'fc-redes-07', tema: 'redes', f: 'ARP faz o quê?', v: 'Descobre o endereço MAC a partir de um IP (camada 2/3)' },
  { id: 'fc-redes-08', tema: 'redes', f: 'Etapas do DHCP', v: 'DORA: Discover, Offer, Request, Acknowledge' },
  { id: 'fc-redes-09', tema: 'redes', f: 'Handshake TCP', v: 'SYN → SYN-ACK → ACK' },
  { id: 'fc-redes-10', tema: 'redes', f: 'Hub × Switch × Roteador (camadas)', v: 'Hub: 1 · Switch: 2 (MAC) · Roteador: 3 (IP)' },
  // SO
  { id: 'fc-so-01', tema: 'so', f: 'Condições de Coffman (deadlock)', v: 'Exclusão mútua, posse e espera, não preempção, espera circular' },
  { id: 'fc-so-02', tema: 'so', f: 'Valores de permissão Linux r, w, x', v: 'r = 4, w = 2, x = 1 (dono / grupo / outros)' },
  { id: 'fc-so-03', tema: 'so', f: 'Solução para starvation no escalonamento por prioridade', v: 'Aging (envelhecimento)' },
  { id: 'fc-so-04', tema: 'so', f: 'Thrashing', v: 'Excesso de page faults: o sistema gasta mais tempo paginando do que executando' },
  { id: 'fc-so-05', tema: 'so', f: '> × >> × 2> no shell', v: '> sobrescreve · >> anexa · 2> redireciona a saída de erro' },
  { id: 'fc-so-06', tema: 'so', f: 'Diretório de logs no Linux', v: '/var/log' },
  // BD
  { id: 'fc-bd-01', tema: 'bd', f: 'Ordem lógica de execução do SELECT', v: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY' },
  { id: 'fc-bd-02', tema: 'bd', f: 'DDL × DML × DCL × TCL', v: 'DDL: CREATE/ALTER/DROP/TRUNCATE · DML: SELECT/INSERT/UPDATE/DELETE · DCL: GRANT/REVOKE · TCL: COMMIT/ROLLBACK' },
  { id: 'fc-bd-03', tema: 'bd', f: '1FN, 2FN, 3FN', v: '1FN atômico · 2FN sem dependência parcial · 3FN sem dependência transitiva' },
  { id: 'fc-bd-04', tema: 'bd', f: 'ACID', v: 'Atomicidade, Consistência, Isolamento, Durabilidade' },
  { id: 'fc-bd-05', tema: 'bd', f: 'COUNT(*) × COUNT(coluna)', v: 'COUNT(*) conta todas as linhas; COUNT(coluna) ignora NULL' },
  { id: 'fc-bd-06', tema: 'bd', f: 'WHERE × HAVING', v: 'WHERE filtra linhas (antes do GROUP BY); HAVING filtra grupos (aceita agregações)' },
  // Programação
  { id: 'fc-prog-01', tema: 'prog', f: 'Complexidade da busca binária', v: 'O(log n) — exige vetor ordenado' },
  { id: 'fc-prog-02', tema: 'prog', f: 'Pior caso: Quick, Merge, Heap, Bubble', v: 'Quick O(n²) · Merge O(n log n) · Heap O(n log n) · Bubble O(n²)' },
  { id: 'fc-prog-03', tema: 'prog', f: 'Pilha × Fila', v: 'Pilha: LIFO · Fila: FIFO' },
  { id: 'fc-prog-04', tema: 'prog', f: 'Percursos em árvore binária', v: 'Pré: R-E-D · Em-ordem: E-R-D (ordenado na ABB) · Pós: E-D-R' },
  { id: 'fc-prog-05', tema: 'prog', f: '4 pilares da POO', v: 'Abstração, Encapsulamento, Herança, Polimorfismo' },
  { id: 'fc-prog-06', tema: 'prog', f: 'Sobrecarga × Sobrescrita', v: 'Sobrecarga (overload): mesmo nome, parâmetros diferentes · Sobrescrita (override): subclasse redefine método da superclasse' },
  // ES
  { id: 'fc-es-01', tema: 'es', f: 'Papéis do Scrum', v: 'Product Owner, Scrum Master, Developers' },
  { id: 'fc-es-02', tema: 'es', f: 'Time-boxes do Scrum (sprint de 1 mês)', v: 'Sprint ≤ 1 mês · Planning 8h · Daily 15 min · Review 4h · Retro 3h' },
  { id: 'fc-es-03', tema: 'es', f: 'Caixa-preta × caixa-branca', v: 'Preta: requisitos/entradas e saídas · Branca: estrutura interna do código' },
  { id: 'fc-es-04', tema: 'es', f: 'Artefatos Scrum e seus compromissos', v: 'Product Backlog → Meta do Produto · Sprint Backlog → Meta da Sprint · Incremento → Definição de Pronto' },
  { id: 'fc-es-05', tema: 'es', f: 'Modelo espiral — foco', v: 'Análise de riscos a cada ciclo' },
  // Segurança
  { id: 'fc-seg-01', tema: 'seg', f: 'Sigilo com criptografia assimétrica', v: 'Cifra com a chave PÚBLICA do destinatário; decifra com a PRIVADA dele' },
  { id: 'fc-seg-02', tema: 'seg', f: 'Assinatura digital', v: 'Assina com a PRIVADA do remetente; verifica com a PÚBLICA dele → autenticidade, integridade, não repúdio' },
  { id: 'fc-seg-03', tema: 'seg', f: 'Simétricos × assimétricos × hash', v: 'Simétricos: AES, DES, 3DES · Assimétricos: RSA, ECC · Hash: SHA-2, SHA-3 (MD5/SHA-1 obsoletos)' },
  { id: 'fc-seg-04', tema: 'seg', f: 'Backup incremental × diferencial', v: 'Incremental: desde o último backup qualquer · Diferencial: desde o último completo' },
  { id: 'fc-seg-05', tema: 'seg', f: 'IDS × IPS', v: 'IDS detecta e alerta · IPS detecta e bloqueia' },
  { id: 'fc-seg-06', tema: 'seg', f: 'Vírus × Worm × Trojan', v: 'Vírus precisa de hospedeiro · Worm se replica sozinho pela rede · Trojan se disfarça de programa legítimo' },
  { id: 'fc-seg-07', tema: 'seg', f: 'Fatores de autenticação', v: 'Algo que você sabe (senha), tem (token/celular), é (biometria)' },
  // Web
  { id: 'fc-web-01', tema: 'web', f: 'HTTP 200, 201, 301, 302, 304', v: 'OK · Created · Moved Permanently · Found (temporário) · Not Modified' },
  { id: 'fc-web-02', tema: 'web', f: 'HTTP 400, 401, 403, 404, 500, 503', v: 'Bad Request · Unauthorized (não autenticado) · Forbidden · Not Found · Internal Server Error · Service Unavailable' },
  { id: 'fc-web-03', tema: 'web', f: 'Métodos HTTP idempotentes', v: 'GET, PUT, DELETE, HEAD, OPTIONS (POST não é)' },
  { id: 'fc-web-04', tema: 'web', f: 'Especificidade CSS (maior → menor)', v: 'inline > #id > .classe/[atributo]/:pseudo-classe > elemento' },
  // HW
  { id: 'fc-hw-01', tema: 'hw', f: 'RAID 0, 1, 5, 6, 10 (mín. discos)', v: '0: striping (2) · 1: espelho (2) · 5: paridade (3) · 6: paridade dupla (4) · 10: espelho+striping (4)' },
  { id: 'fc-hw-02', tema: 'hw', f: 'Potências de 2 até 2^10', v: '1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024' },
  { id: 'fc-hw-03', tema: 'hw', f: 'Hex A–F em decimal', v: 'A=10, B=11, C=12, D=13, E=14, F=15' },
  { id: 'fc-hw-04', tema: 'hw', f: 'Faixa de inteiros em complemento de dois, 8 bits', v: '−128 a 127' },
  // Gov
  { id: 'fc-gov-01', tema: 'gov', f: 'Incidente × Problema (ITIL)', v: 'Incidente: restaurar o serviço rápido · Problema: achar e tratar a causa raiz' },
  { id: 'fc-gov-02', tema: 'gov', f: 'IaaS × PaaS × SaaS', v: 'IaaS: infraestrutura (VMs) · PaaS: plataforma p/ seu código · SaaS: software pronto (webmail)' },
  { id: 'fc-gov-03', tema: 'gov', f: 'SLA × OLA × UC', v: 'SLA: com o cliente · OLA: entre áreas internas · UC (contrato de apoio): com fornecedor externo' },
  { id: 'fc-gov-04', tema: 'gov', f: 'Hipervisor tipo 1 × tipo 2', v: 'Tipo 1: bare metal (ESXi, Hyper-V, Xen) · Tipo 2: hospedado (VirtualBox, VMware Workstation)' },
  // LGPD
  { id: 'fc-lgpd-01', tema: 'lgpd', f: 'Dados pessoais sensíveis (LGPD)', v: 'Origem racial/étnica, religião, opinião política, filiação sindical/religiosa/filosófica/política, saúde, vida sexual, genético, biométrico' },
  { id: 'fc-lgpd-02', tema: 'lgpd', f: 'Controlador × Operador × Encarregado', v: 'Controlador decide · Operador executa em nome dele · Encarregado (DPO) é o canal com titulares e ANPD' },
  { id: 'fc-lgpd-03', tema: 'lgpd', f: 'Quantas bases legais no art. 7º da LGPD?', v: 'Dez — o consentimento é só uma delas' },
  { id: 'fc-lgpd-04', tema: 'lgpd', f: 'Multa simples máxima da LGPD', v: 'Até 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração' },
  // RL
  { id: 'fc-rl-01', tema: 'rl', f: 'Negação de "Todo A é B"', v: 'Algum A não é B' },
  { id: 'fc-rl-02', tema: 'rl', f: 'De Morgan', v: '¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q' },
  { id: 'fc-rl-03', tema: 'rl', f: 'Equivalentes de p → q', v: '¬q → ¬p (contrapositiva) e ¬p ∨ q' },
  { id: 'fc-rl-04', tema: 'rl', f: 'Negação de p → q', v: 'p ∧ ¬q' },
  // PT
  { id: 'fc-pt-01', tema: 'pt', f: '"Haver" no sentido de existir', v: 'Impessoal, sempre no singular: "Havia problemas", "Deve haver soluções"' },
  { id: 'fc-pt-02', tema: 'pt', f: 'Truque da crase', v: 'Troque por palavra masculina: se virar "ao", use "à"' }
];
