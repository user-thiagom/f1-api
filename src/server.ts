import 'dotenv/config'
import fastfy from "fastify";
import cors from '@fastify/cors'

const server = fastfy({ logger: true })

server.register(cors, {
    origin: "*",
    methods: ["GET"]
})

const teams = [
    { id: 1, name: "Ferrari", base: "Itália" },
    { id: 2, name: "Red Bull Racing", base: "Reino Unido" },
    { id: 3, name: "Mercedes", base: "Reino Unido" },
    { id: 4, name: "McLaren", base: "Reino Unido" },
    { id: 5, name: "Williams", base: "Reino Unido" },
    { id: 6, name: "Alpine", base: "França" },
    { id: 7, name: "Aston Martin", base: "Reino Unido" },
    { id: 8, name: "AlphaTauri", base: "Itália" },
    { id: 9, name: "Sauber", base: "Suíça" },
    { id: 10, name: "Haas", base: "Estados Unidos" }
]

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Sergio Pérez", team: "Red Bull Racing" },
    { id: 3, name: "Lewis Hamilton", team: "Mercedes" },
    { id: 4, name: "George Russell", team: "Mercedes" },
    { id: 5, name: "Charles Leclerc", team: "Ferrari" },
    { id: 6, name: "Carlos Sainz", team: "Ferrari" },
    { id: 7, name: "Lando Norris", team: "McLaren" },
    { id: 8, name: "Oscar Piastri", team: "McLaren" },
    { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
    { id: 10, name: "Lance Stroll", team: "Aston Martin" },
    { id: 11, name: "Pierre Gasly", team: "Alpine" },
    { id: 12, name: "Esteban Ocon", team: "Alpine" },
    { id: 13, name: "Alex Albon", team: "Williams" },
    { id: 14, name: "Logan Sargeant", team: "Williams" },
    { id: 15, name: "Yuki Tsunoda", team: "AlphaTauri" },
    { id: 16, name: "Daniel Ricciardo", team: "AlphaTauri" },
    { id: 17, name: "Valtteri Bottas", team: "Sauber" },
    { id: 18, name: "Zhou Guanyu", team: "Sauber" },
    { id: 19, name: "Kevin Magnussen", team: "Haas" },
    { id: 20, name: "Nico Hülkenberg", team: "Haas" }
]

server.get("/teams", async (req, resp) => {
    resp.type('application/json').code(200)

    return teams
})

server.get("/drivers", async (req, resp) => {
    resp.type('application/json').code(200)

    return drivers
})

interface DriverParams{
    id: string
}

server.get<{Params:DriverParams}>("/drivers/:id", async (req, resp) => {
    const id = parseInt(req.params.id)
    const driver = drivers.find(d => d.id === id)

    if (!driver) {
        resp.type('application/json').code(404)
        return {message: "Driver not found"}
    } else{
        resp.type('application/json').code(200)
        return driver
    }
})

server.listen({port: 3333}, ()=>{
    console.log(`Server Init`)
})