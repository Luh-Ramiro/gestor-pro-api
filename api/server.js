const jsonServer = require("json-server")
const db = require("../db.json")

const server = jsonServer.create()
server.use(jsonServer.defaults())
server.use(jsonServer.router(db))

module.exports = server