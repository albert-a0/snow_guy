        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form submission handler (placeholder - no calculation logic as requested)
document.getElementById('costEstimateForm').addEventListener('submit', function(e) {
            e.preventDefault();

            // Show the result section
            document.getElementById('estimateResult').style.display = 'block';


            // // Placeholder price (you'll implement the actual calculation logic)
            // document.getElementById('estimatedPrice').textContent = '$500.00';

            // Scroll to result
            document.getElementById('estimateResult').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            var propType = document.getElementById('propertyType').value;
            var propSize = parseFloat(document.getElementById('areaSize').value);
            var propSnowDepth = document.getElementById('snowDepth').value;
            var propDifficulty = document.getElementById('difficulty').value;
            var estimatedPrice = getPrice(propType, propSize, propSnowDepth, propDifficulty);

            // Display the estimated price
            document.getElementById('estimatedPrice').textContent = '$' + estimatedPrice.toFixed(2);
});

function getPrice(propType, size, snowDepth,propDifficulty){
    // property type rates
    const RESIDENTIAL = 1.0;
    const COMMERCIAL = 1.3;
    
    // price result
    var price = 0;


    // size calc
    if(size >0 && size <= 1000){
        price += 0.035 * size;
    }else if(size >1001 && size <= 2500){
        price += 0.030 * size;
    }else if(size >2501 && size <= 5000){
        price += 0.025 * size;
    }else if(size >5001 && size <= 10000){
        price += 0.020 * size;
    }else{
        price += 0.015 * size;
    };

    // property type calc
    if(propType === "residential"){
        price *=  RESIDENTIAL;
    }else if(propType === "commercial"){
        price *= COMMERCIAL;
    };

    // snow depth calc
    if(snowDepth == "1-3"){
        price *= 1.0;
    }else if(snowDepth == "4-6"){
        price *= 1.4;
    }else if(snowDepth == "7-12"){
        price *= 1.8;
    }else if(snowDepth == "12+"){
        price *= 2.5;
    };

    // difficulty calc
    if(propDifficulty == "easy"){
        price *= 1.0;
    }else if(propDifficulty == "moderate"){
        price *= 1.2;
    }else{
        price *= 1.5;
    };



    if(propType == "residential" && price < 50){
        price = 50;
    }else if(propType == "commercial" && price < 100){
        price = 100;
    }

    return price;
}