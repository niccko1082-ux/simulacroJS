

const URL = "http://localhost:3000";

export async function getApi() {
    const res = await fetch(URL, {
        method : 'GET'
    })

    if(!res.ok) {
        throw new Error('Error al cargar los datos')
    }

    return res
}

export async function create(user){
    
}