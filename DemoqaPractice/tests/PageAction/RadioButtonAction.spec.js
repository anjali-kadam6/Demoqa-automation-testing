
import { RadioButtonObject } from "../PageObject/RadioButtonObject.spec.js";

export class RadioButtonAction extends RadioButtonObject {

    constructor(page, expect) {

        super(page, expect);

    }

    // Open Radio Button Website
    async openRadioButtonPage() {

        await this.launchbrowserandgotourl(
            "https://demoqa.com/radio-button"
        );

    }

    // Click Yes Radio Button
    async clickYesRadioButton() {

        await this.yesLabel.click();

    }

    // Click Impressive Radio Button
    async clickImpressiveRadioButton() {

        await this.impressiveLabel.click();

    }

    // Verify Yes Radio Button
    async verifyYesRadioButton() {

        await this.expect(this.yesRadioButton).toBeChecked();

        await this.expect(this.resultMessage).toHaveText("Yes");

        console.log("Yes Radio Button selected successfully");

    }

    // Verify Impressive Radio Button
    async verifyImpressiveRadioButton() {

        await this.expect(this.impressiveRadioButton).toBeChecked();

        await this.expect(this.resultMessage).toHaveText("Impressive");

        console.log("Impressive Radio Button selected successfully");

    }

    // Verify No Radio Button is Disabled
    async verifyNoRadioButtonDisabled() {

        await this.expect(this.noRadioButton).toBeDisabled();

        console.log("No Radio Button is disabled");

    }

}
