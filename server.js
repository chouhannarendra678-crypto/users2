// const jsonServer = require('json-server');

//npm i json-server@0.17.4
//npm init -y
import jsonServer from 'json-server'
 
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
 
const PORT = process.env.PORT||3001
 
server.use(middlewares)
server.use(router)
server.listen(PORT, () => {
  console.log(`JSON Server is running ${PORT}`)
});
 


