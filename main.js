const url = 'https://rickandmortyapi.com/api/character';

const respuesta = fetch(url)
                  .then( respuesta => respuesta.json ())
                  .then(data => {return data.results })
                  .catch(error => console.log(error))
                  .finally(() => console.log ("proceso terminado"));

console.log (respuesta);

// obtener personajes

const obtenerPersonajes = async () => { 
    respuesta.map(
        (personajes) => {
            return {
                id: personajes.id,
                name: personajes.name,
                status: personajes.status,
                species: personajes.species,
                sex: pesonajes.gender,
                image: personajes.image
            }
         }
        )
    }

    async function mostrarPersonajes() {
        const personajes = await respuesta;
        const section = document.getElementById("contenedor");
        let html = "";
        personajes.forEach( personajes => {
            html += `
        <div class="card" id=${obtenerPersonajes.name}>
        <img src=${personajes.image} alt=${personajes.name}>
        <h2>${personajes.name}</h2>
        <p>Estado: ${personajes.status}</p>
        <p>Especie: ${personajes.species}</p>
        <p>Especie: ${personajes.gender}</p>
      </div>
      `
        })
        console.log(personajes)
        section.innerHTML = html;
    }
    mostrarPersonajes();
