function calculateFreight() {
    // 1. Get Input Values
    const L = parseFloat(document.getElementById('length').value) || 0;
    const W = parseFloat(document.getElementById('width').value) || 0;
    const H = parseFloat(document.getElementById('height').value) || 0;
    const grossWeight = parseFloat(document.getElementById('weight').value) || 0;
    const pieces = parseFloat(document.getElementById('pieces').value) || 1;

    // Validate inputs
    if (L === 0 || W === 0 || H === 0 || grossWeight === 0) {
        alert("Please fill in all fields (Length, Width, Height, and Weight) correctly.");
        return;
    }

    // 2. Perform Calculations
    
    // Calculate Volume in CBM
    // Formula: (Length * Width * Height) / 1,000,000 * Piece Count
    // We divide by 1,000,000 to convert cubic cm to cubic meters
    const totalVolumeCBM = ((L * W * H) / 1000000) * pieces;
    
    // Calculate Volumetric Weight
    // Standard Air Freight Divisor is 6000
    // Formula: (Length * Width * Height / 6000) * Piece Count
    const volWeight = ((L * W * H) / 6000) * pieces;

    // Intelligent Selection: Compare Actual vs Volumetric
    const chargeableWeight = Math.max(grossWeight, volWeight);

    // 3. Display Results
    document.getElementById('volCBM').innerText = totalVolumeCBM.toFixed(3) + " CBM";
    document.getElementById('volWeight').innerText = volWeight.toFixed(2) + " kg";
    document.getElementById('actWeight').innerText = grossWeight.toFixed(2) + " kg";
    document.getElementById('chargeWeight').innerText = chargeableWeight.toFixed(2) + " kg";

    // 4. Transport Recommendation Logic
    let recommendationText = "";
    
    // Rule: If volume > 1 CBM OR chargeable weight > 150kg, suggest Sea Freight
    if (totalVolumeCBM > 1 || chargeableWeight > 150) {
        recommendationText = "<strong>Suggestion: Sea Freight (LCL)</strong><br>Due to the high volume/weight, Sea Freight is likely the most cost-effective option.";
    } else {
        recommendationText = "<strong>Suggestion: Air Freight</strong><br>For this smaller, lighter shipment, Air Freight offers the best balance of speed and cost.";
    }

    document.getElementById('transportationMode').innerHTML = recommendationText;
    
    // Show the results box
    document.getElementById('results').style.display = 'block';
}