import CoinbaseWalletSDK from "@coinbase/wallet-sdk";

const APP_NAME = "Basic Coinbase Wallet Example";

const sdk = new CoinbaseWalletSDK({
  appName: APP_NAME,
});

const provider = sdk.makeWeb3Provider();

async function connectWallet() {
  try {
    const accounts = await provider.request({
      method: "eth_requestAccounts",
    });
    console.log("Connected accounts:", accounts);
  } catch (error) {
    console.error("Failed to connect wallet:", error);
  }
}

connectWallet();
