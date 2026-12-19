import { makeCred, checkCred } from '../src/lib/password.js'
const c = await makeCred('gato123'); console.log(c.iter, await checkCred(c,'gato123'), await checkCred(c,'gato124'), await checkCred(null,'x'))
