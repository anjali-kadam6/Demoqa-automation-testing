
import { test, expect } from "@playwright/test";

import { RadioButtonAction } from "../PageAction/RadioButtonAction.spec.js";

test("Verify Yes Radio Button Functionality", async ({ page }) => {

    // Create object
    const radioButtonAction = new RadioButtonAction(page, expect);

    // Open website
    await radioButtonAction.openRadioButtonPage();

    // Click Yes
    await radioButtonAction.clickYesRadioButton();

    // Verify Yes
    await radioButtonAction.verifyYesRadioButton();

});


test("Verify Impressive Radio Button Functionality", async ({ page }) => {

    // Create object
    const radioButtonAction = new RadioButtonAction(page, expect);

    // Open website
    await radioButtonAction.openRadioButtonPage();

    // Click Impressive
    await radioButtonAction.clickImpressiveRadioButton();

    // Verify Impressive
    await radioButtonAction.verifyImpressiveRadioButton();

});


test("Verify No Radio Button is Disabled", async ({ page }) => {

    // Create object
    const radioButtonAction = new RadioButtonAction(page, expect);

    // Open website
    await radioButtonAction.openRadioButtonPage();

    // Verify No is disabled
    await radioButtonAction.verifyNoRadioButtonDisabled();

});
