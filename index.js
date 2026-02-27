//creating json server
const jsonServer=require('json-server')//in here use require instead import

//create resume server
const rbserver=jsonServer.create()

//router for connect with the db.json for data passing
const router=jsonServer.router('db.json')

//middleware it pass the json data
const middleware=jsonServer.defaults()

//PORT (can write caps or ----- , standard port numbers are 3000,8000)
const PORT = 4000

//create a middleware for rb-server
rbserver.use(middleware)

//router for rb-server
rbserver.use(router)

rbserver.listen(PORT,()=>{
    console.log(`RB-server started running at PORT:${PORT}.....waiting for the client request..`);
    
})