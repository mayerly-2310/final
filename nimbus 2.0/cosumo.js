//pasos para consumir apis desdeel frontend

//1. contruir o declarar la direccion del servidor 
// el cliente o frontend se comunica con el backernd os ervidor


// 2. contruir la conexion hacia el API
// que llamamos peticion 

// 3. implemetar la conexion 

export async function consumirAPI(datos) {
    let url ="localhost:8080/registro"
    let petecion ={
        method:"POST",
        boby:JSON.stringify (datos)
    } // json

    let respuesta = await fetch (url, petecion)
    return await repuesta .JSON()

    
}