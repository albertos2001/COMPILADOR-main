function parse(tokens) {

    const ast = {
        type: "Program",
        body: []
    };

    const errors = [];


    for (const token of tokens) {


        // Verificar que la instrucción exista

        const validInstructions = [
            "AVANZAR",
            "RETROCEDER",
            "GIRAR_IZQUIERDA",
            "GIRAR_DERECHA"
        ];


        if (!validInstructions.includes(token.type)) {

            errors.push({

                line: token.line,

                type: "ERR_SYN_03",

                message: `Instrucción no reconocida: ${token.type}`

            });

            continue;

        }



        // Verificar existencia del parámetro

        if (token.value === null || token.value === undefined) {

            errors.push({

                line: token.line,

                type: "ERR_SYN_01",

                message: `Se esperaba un valor numérico después de ${token.type}`

            });

            continue;

        }



        // Crear nodo AST según la instrucción

        switch(token.type) {


            case "AVANZAR":

                ast.body.push({

                    type: "MoveForward",

                    value: token.value,

                    line: token.line

                });

                break;



            case "RETROCEDER":

                ast.body.push({

                    type: "MoveBackward",

                    value: token.value,

                    line: token.line

                });

                break;



            case "GIRAR_IZQUIERDA":

                ast.body.push({

                    type: "TurnLeft",

                    value: token.value,

                    line: token.line

                });

                break;



            case "GIRAR_DERECHA":

                ast.body.push({

                    type: "TurnRight",

                    value: token.value,

                    line: token.line

                });

                break;


        }


    }


    return {

        ast,

        errors

    };


}


module.exports = parse;