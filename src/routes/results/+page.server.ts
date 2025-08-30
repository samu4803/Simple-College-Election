import { electionCategories } from "../../hooks.server";
export async function load() {
    return{
        "categories":JSON.stringify(electionCategories),
    }
}