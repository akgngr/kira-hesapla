export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // Default all numeric inputs to 0 if they are not provided to prevent NaN errors
  const houseQm = Number(body.houseQm) || 0;
  const nebenkostenMultiplier = Number(body.nebenkostenMultiplier) || 0;
  const heizungMultiplier = Number(body.heizungMultiplier) || 0;
  const landlordKaltmieteInput = Number(body.landlordKaltmiete) || 0;
  const warmmieteInput = Number(body.warmmieteInput) || 0;
  let deposit = Number(body.deposit) || 0;
  const izinVerilenKira = Number(body.izinVerilenKira) || 0;
  let landlordNebenkosten = Number(body.landlordNebenkosten) || 0;
  let landlordHeizung = Number(body.landlordHeizung) || 0;
  let costsEstimated = false;

  // --- New Logic: Estimate Nebenkosten/Heizung if not provided ---
  if (warmmieteInput > 0 && landlordKaltmieteInput > 0 && landlordNebenkosten === 0 && landlordHeizung === 0) {
    const implicitTotalOperatingCosts = warmmieteInput - landlordKaltmieteInput;
    if (implicitTotalOperatingCosts > 0) {
        const standardNebenkostenForRatio = houseQm * nebenkostenMultiplier;
        const standardHeizungForRatio = houseQm * heizungMultiplier;
        const totalStandardRatio = standardNebenkostenForRatio + standardHeizungForRatio;

        if (totalStandardRatio > 0) {
            const nebenkostenRatio = standardNebenkostenForRatio / totalStandardRatio;
            landlordNebenkosten = implicitTotalOperatingCosts * nebenkostenRatio;
            landlordHeizung = implicitTotalOperatingCosts - landlordNebenkosten; // Assign the remainder to heizung
            costsEstimated = true;
        }
    }
  }

  // Step 1: Calculate standard costs (Jobcenter baseline)
  const standartNebenkosten = houseQm * nebenkostenMultiplier;
  const standartHeizung = houseQm * heizungMultiplier;

  // Step 2: Calculate the difference between landlord costs and standard costs
  const nebenkostenFarki = landlordNebenkosten > 0 ? landlordNebenkosten - standartNebenkosten : 0;
  const heizungFarki = landlordHeizung > 0 ? landlordHeizung - standartHeizung : 0;
  
  const toplamNebenkosten = standartNebenkosten;
  const toplamHeizung = standartHeizung;

  // --- Smart-Fill Logic for Kaltmiete/Deposit ---
  let landlordKaltmieteSource = 'input';
  let depositSource = 'input';
  let tempLandlordKaltmiete = landlordKaltmieteInput;

  if (tempLandlordKaltmiete && !deposit) {
    deposit = tempLandlordKaltmiete * 3;
    depositSource = 'derived_from_kaltmiete';
  } else if (!tempLandlordKaltmiete && deposit) {
    tempLandlordKaltmiete = deposit / 3;
    landlordKaltmieteSource = 'derived_from_deposit';
  }

  // Step 4: Determine the final Kaltmiete to be used in calculations
  let kaltmiete;
  let kaltmieteSource;

  if (tempLandlordKaltmiete) {
    kaltmiete = tempLandlordKaltmiete;
    kaltmieteSource = 'landlord';
  } else if (warmmieteInput) {
    const actualNebenkosten = landlordNebenkosten > 0 ? landlordNebenkosten : standartNebenkosten;
    const actualHeizung = landlordHeizung > 0 ? landlordHeizung : standartHeizung;
    kaltmiete = warmmieteInput - actualNebenkosten - actualHeizung;
    kaltmieteSource = 'warmmiete';
  } else {
    kaltmiete = izinVerilenKira - toplamNebenkosten;
    kaltmieteSource = 'jobcenter';
  }
  
  kaltmiete = Math.max(0, kaltmiete);

  const warmmiete = kaltmiete + toplamNebenkosten + toplamHeizung;

  return {
    toplamNebenkosten: parseFloat(toplamNebenkosten.toFixed(2)),
    toplamHeizung: parseFloat(toplamHeizung.toFixed(2)),
    kaltmiete: parseFloat(kaltmiete.toFixed(2)),
    warmmiete: parseFloat(warmmiete.toFixed(2)),
    izinVerilenKira: body.izinVerilenKira,

    landlordNebenkosten: landlordNebenkosten > 0 ? parseFloat(landlordNebenkosten.toFixed(2)) : null,
    landlordHeizung: landlordHeizung > 0 ? parseFloat(landlordHeizung.toFixed(2)) : null,
    nebenkostenFarki: parseFloat(nebenkostenFarki.toFixed(2)),
    heizungFarki: parseFloat(heizungFarki.toFixed(2)),

    deposit: deposit ? parseFloat(deposit.toFixed(2)) : null,
    warmmieteInput: body.warmmieteInput != null ? parseFloat(warmmieteInput.toFixed(2)) : null,
    landlordKaltmiete: tempLandlordKaltmiete ? parseFloat(tempLandlordKaltmiete.toFixed(2)) : null,
    
    kaltmieteSource: kaltmieteSource,
    landlordKaltmieteSource: landlordKaltmieteSource,
    depositSource: depositSource,
    costsEstimated: costsEstimated, // Flag to indicate if costs were estimated
  };
});
