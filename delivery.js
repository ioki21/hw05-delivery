//რას აკეთებს პროგრამა და რა არის შენი საფასურის წესები.
// საფასურის წესები 
//50 ლარი და მეტი შეკვეთის დროს, მიტანა უფასოა 
//50 ლარზე ნაკლები შეკვეთის დროს მიტანა 3 ლარი + 0.5 თითო კილომეტრზე 
// date 
const orderTotal = 25; // შეკვეთის ჯამი 
const distanceKm = 5; // მანძილი 
const isMember = false; // წევრი არ არის
// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;
// decision
let deliveryFee;
let isFreeDelivery;
if (isMember || orderTotal >= 50){
    deliveryFee = 0;
    isFreeDelivery = true;
} else {
    deliveryFee = calculatedFee;
    isFreeDelivery = false ;
}
// result
const decisionText = isFreeDelivery ? "უფასო მიტანა": "ფასიანი მიტანა";
const resultMessage = `შეკვეთა: ${orderTotal} ლარი , მანძილი ${distanceKm} კმ , წევრი: ${isMember ? "კი" : "არა"} -> ${decisionText} ("საფასური: ${deliveryFee} ლარი ").`;
console.log(resultMessage);
