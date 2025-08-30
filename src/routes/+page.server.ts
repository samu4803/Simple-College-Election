import { redirect, type Actions } from "@sveltejs/kit";
import { voters } from "../hooks.server";
export const actions={
    caste:async function ({params,request}) {
        let data=await request.formData();
        let a=await voters.find({"name":data.get("name")}).toArray();
        if (a.length==0) {
            voters.insertOne({"name":data.get("name")});
        }
        redirect(303,"/"+data.get("name"));
    }
} satisfies Actions
