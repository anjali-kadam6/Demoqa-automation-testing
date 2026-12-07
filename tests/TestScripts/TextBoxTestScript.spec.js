import { test, expect } from "@playwright/test";

import { TextBoxAction } from "../PageAction/TextBoxAction.spec.js";

test("Verify DemoQA Text Box Functionality", async ({ page }) => {

    // Create object of TextBoxAction
    const textBoxAction = new TextBoxAction(page, expect);

    // Test Data
    const name = "Diksha Wadkar";
    const email = "diksha@gmail.com";
    const currentAddress = "Pune Maharashtra";
    const permanentAddress = "Pune Maharashtra";

    // Open DemoQA Text Box Website
    await textBoxAction.launchbrowserandgotourl(
        "https://demoqa.com/text-box"
    );

    // Enter Full Name
    await textBoxAction.enterFullName(name);

    // Enter Email
    await textBoxAction.enterEmail(email);

    // Enter Current Address
    await textBoxAction.enterCurrentAddress(currentAddress);

    // Enter Permanent Address
    await textBoxAction.enterPermanentAddress(permanentAddress);

    // Click Submit
    await textBoxAction.clickSubmitButton();

    // Verify Submitted Details
    await textBoxAction.verifyTextBoxDetails(
        name,
        email,
        currentAddress,
        permanentAddress
    );

});
