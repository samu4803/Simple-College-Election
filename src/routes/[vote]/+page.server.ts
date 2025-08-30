import type { Actions } from "../$types";
import { parties, electionCategories, elections } from "../../hooks.server";
export async function load() {
    return {
        "electionCategories": JSON.stringify(electionCategories)
    }
}
let selected: number | null = null;
export let actions = {
    selectCategory: async function ({ request, params }) {
        const data = await request.formData();
        let electionCategoryNumber = data.get("vote");
        selected = parseInt(electionCategoryNumber!.toString());
        let currentParties = await parties.find({ "for": electionCategories[selected] }).toArray();
        let hasVoted = false;
        let categories: boolean[] = [];
        electionCategories.forEach(() => categories.push(false));
        categories[selected] = true;
        if (selected != null) {
            let category = await elections.findOne({ "name": electionCategories[selected] })
            if (category != null) {
                let temp: string[] = category["voters"];
                if (temp != null && temp.includes(params.vote)) hasVoted = true;
            }
        }
        return {
            "parties": JSON.stringify(currentParties),
            "categories": categories,
            "hasVoted": hasVoted,
        }
    },
    vote: async function ({ request, params, }) {
        const data = await request.formData();
        let name = data.get("partyName");
        let electionCategory:String = electionCategories[selected!];
        let party = await parties.findOne({ "name": name, "for": electionCategory });
        let voters = await elections.findOne({ "name": electionCategory.toLowerCase() });
        if (voters != null) {
            await elections.deleteOne(voters);
            if (voters["voters"] == null) voters["voters"] = [params.vote];
            else {
                let temp: string[] = voters["voters"];
                temp.push(params.vote);
                voters["voters"] = temp;
            }
            await elections.insertOne(voters);
        }
        if (party != null) {
            await parties.deleteOne(party);
            if (party["vote"] == null) party["vote"] = 1;
            else party["vote"] += 1;
            await parties.insertOne(party);
        }
    },
} satisfies Actions