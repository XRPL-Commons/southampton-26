import chalk from "chalk";
import { Client, Payment, xrpToDrops } from "xrpl";

export async function payment() {
    const client = new Client(""); // TODO: add a valid URL to connect to a network
    
    await client.connect();

    const { wallet: sender, balance: senderBalance } = await ...; // TODO: add code to create and load a wallet 
    const { wallet: receiver, balance: receiverBalance } = await ...; // TODO
    
    console.log("Sender: ", sender.address);
    console.log("Sender balance: ", senderBalance);
``
    console.log("Receiver: ", receiver.address);
    console.log("Receiver balance: ", receiverBalance);

    const paymentTx: Payment = {
        // TODO: add code to create a payment transaction
    }

    const paymentResult = await client.submitAndWait(paymentTx, { wallet: sender, autofill: true });

    if(paymentResult.result.validated) {
        console.log("✅ Payment successful: ", paymentResult.result.hash);
    } else {
        console.log("❌ Payment failed: ", paymentResult.result);
    }

    client.disconnect();
}
