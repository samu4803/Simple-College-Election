import {MONGODB} from"$env/static/private";
import {MongoClient} from "mongodb";

const client=new MongoClient(MONGODB);
async function connect() {
   await client.connect();
}
connect();
export let elections= client.db().collection("elections");
export let voters= client.db().collection("voters");
export let parties= client.db().collection("parties");
export let electionCategories=["president","cr","manger","headboy"]