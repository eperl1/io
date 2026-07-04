const { chromium } = require('playwright');

async function autoRenewTickHosting() {
    console.log("Launching automated browser...");
    const browser = await chromium.launch({ headless: true }); // Change to false if debugging locally
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        // 1. Log into your Tick Hosting Dashboard
        await page.goto('https://tickhosting.com'); // Update with the exact login endpoint
        await page.fill('input[type="email"]', 'YOUR_TICK_HOSTING_EMAIL');
        await page.fill('input[type="password"]', 'YOUR_TICK_HOSTING_PASSWORD');
        await page.click('button[type="submit"]');
        await page.waitForTimeout(5000); // Give the dashboard time to pull your token

        // 2. Navigate to your specific Server Renewal card
        await page.goto('https://tickhosting.com'); 
        
        // 3. Locate the Active "Renew Server" target
        // Tick Hosting forces an ad layer. Playwright handles this by waiting for the ad frame or clicking through
        const renewButton = page.locator('text=Renew Server');
        
        if (await renewButton.isVisible() && await renewButton.isEnabled()) {
            console.log("Renew window open! Triggering ad loop...");
            await renewButton.click();
            
            // Wait for Tick Hosting's ad timer/pop-up window to finish (usually 10-15 seconds)
            await page.waitForTimeout(16000); 
            
            console.log("Tick Hosting renewal successfully pushed!");
        } else {
            console.log("Server is still on cooldown. Will retry on the next interval loop.");
        }

    } catch (error) {
        console.error("Automation error occurred: ", error);
    } finally {
        await browser.close();
    }
}

// Tick Hosting allows 6 renewals a day (every 4 hours max)
// We set the loop to check the web status every 3 hours and 50 minutes to stay ahead of expiration
const executionInterval = 3.83 * 60 * 60 * 1000; 
setInterval(autoRenewTickHosting, executionInterval);

// Run immediately upon starting the cloud container
autoRenewTickHosting();
