import axios from "axios";

export async function getVaraPrice() {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: "vara-network",   
          vs_currencies: "usd" 
        }
      }
    );

    const varaUsdPrice = response.data["vara-network"].usd;

    return varaUsdPrice;
  } catch (e: any) {
    const error = (e as Error);
    console.error("Error al obtener precio:", error.message);
    return 0;
  }
}
