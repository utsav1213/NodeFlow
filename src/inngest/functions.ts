import { inngest } from "./client";
export const helloworld = inngest.
    createFunction(
        {
            id:"hello-world",
        },
        {
        event:"test/hello.world",          
        }
        async ({ event, step }) => {
            
        }

 )