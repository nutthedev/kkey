import { navbar } from "../../componants/navbar";
import { box } from "../../web3/connect";

function ssr({ wallet }) {
    return /*html*/`
    <div class="flex flex-col min-h-screen">
        ${navbar()}
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 flex-grow w-[100%]">
            <div class="max-w-xl m-auto flex flex-col w-[100%] justify-center items-start text-start">
                <h1 class="text-6xl font-bold text-white">Utilize the ICO Platform to grow your company.</h1>
            </div>
            <div>https://yourdivi.com/ico-land-divi-nft-crypto-website-layout/</div>
        </div>
    </div>
    `;
}

async function render(wallet) {
    const safeWalletAddress = wallet?.address || box.ZERO;

    const data = {
        safeWalletAddress,
        wallet
    }

    const app = document.querySelector('#app');
    app.innerHTML = ssr(data);
}

export { render };