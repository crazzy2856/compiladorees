// Compilador simples: converte expressões aritméticas para JavaScript
// Linguagem suportada: números, +, -, *, /
// Exemplo: compile("2 + 3 * 4") => 14

function tokenize(input) {
  return input.match(/\d+|[+\-*/()]/g);
}

function parse(tokens) {
  let pos = 0;

  function parseExpression() {
    let node = parseTerm();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      let op = tokens[pos++];
      let right = parseTerm();
      node = { type: 'binary', op, left: node, right };
    }
    return node;
  }

  function parseTerm() {
    let node = parseFactor();
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      let op = tokens[pos++];
      let right = parseFactor();
      node = { type: 'binary', op, left: node, right };
    }
    return node;
  }

  function parseFactor() {
    let token = tokens[pos++];
    if (/^\d+$/.test(token)) return { type: 'number', value: Number(token) };
    if (token === '(') {
      let expr = parseExpression();
      pos++; // salto do ')'
      return expr;
    }
    throw new Error('Token inesperado: ' + token);
  }

  return parseExpression();
}

function generate(node) {
  if (node.type === 'number') return node.value.toString();
  if (node.type === 'binary') {
    return `(${generate(node.left)} ${node.op} ${generate(node.right)})`;
  }
  throw new Error('Nodo desconhecido');
}

function compile(expr) {
  const tokens = tokenize(expr);
  const ast = parse(tokens);
  const jsCode = generate(ast);
  return eval(jsCode); // executa
}

// Teste rápido
console.log(compile("2 + 3 * 4")); // 14
