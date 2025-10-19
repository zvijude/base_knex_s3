import { db } from './db_conn'

async function test() {
  console.log('done')
  db.destroy()
}

test()
