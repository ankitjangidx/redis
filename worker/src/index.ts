import { createClient } from "redis";
const client = createClient();
async function main() {
  try {
    await client.connect();
    console.log("connected redis");
    while (true) {
        const response = await client.brPop("submissions", 0);
        // todo process to pub sub
        console.log(response)
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  } catch (error) {}
}
main()