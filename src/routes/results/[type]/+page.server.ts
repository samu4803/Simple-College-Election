import type { WithId } from "mongodb";
import { parties } from "../../../hooks.server";
interface Price extends WithId<Document> {vote:number};
export async function load({params}:{params:{type:String}}) {
    let data=await parties.find({"for":params.type}).toArray() as unknown as Price[];
    function compare( a:Price, b:Price ) {
        if ( a["vote"] < b["vote"] ){
          return -1;
        }
        if ( a["vote"] > b["vote"] ){
          return 1;
        }
        return 0;
      }
      let winner:Price|undefined=undefined;
      if (data!=null) {
          data.sort(compare);
          winner=data.pop();
        }
    return {
        "results":data==undefined?null: JSON.stringify(data),
        "winner":winner==undefined?null: JSON.stringify(winner)
    }
}