import type { Actions } from "../$types";
import { parties ,electionCategories} from "../../hooks.server";
export async function load() {
    return {
"electionCategories":JSON.stringify(electionCategories)
    }
}
export const actions={
    default:async function ({request}) {
        const data=await request.formData();
        let partyName=data.get("name");
        let partyNumber=data.get("number");
        let partyFor=data.get("vote");
       await parties.insertOne({
        "name":partyName,
        "number":partyNumber,
        "for":electionCategories[partyFor!=null?  parseInt(partyFor.toString()):0],
        "vote":0,
       });
    }
} satisfies Actions