import { createServer } from 'vite'
const server=await createServer({configFile:false,server:{middlewareMode:true},appType:'custom',optimizeDeps:{noDiscovery:true,entries:[]},logLevel:'error'})
try{const suite=await server.ssrLoadModule('/tests/unit-tests.ts');await suite.run()}catch(error){console.error(error);process.exitCode=1}finally{await server.close()}
