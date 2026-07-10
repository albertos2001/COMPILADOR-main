const analisislexico = require("./lexer");
const parse = require("./parser");

const sourceCode = `
AVANZAR 100
GIRAR_DERECHA 90
RETROCEDER 50
`;


const lexicalResult = analisislexico(sourceCode);

const parserResult = parse(lexicalResult.tokens);

console.log(parserResult);