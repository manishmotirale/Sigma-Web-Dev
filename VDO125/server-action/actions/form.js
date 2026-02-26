"use server";
import fs from "fs/promises";

export async function submitAction(e) {

    console.log(e.get("name"), e.get("add"));
    await fs.writeFile("manish.txt", `Name is ${e.get("name")} and Address is ${e.get("add")}`);
}