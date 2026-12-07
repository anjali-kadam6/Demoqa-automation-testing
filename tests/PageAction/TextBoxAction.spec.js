
import { TextBoxObject } from "../PageObject/TextBoxObject.spec.js";

export class TextBoxAction extends TextBoxObject {

    constructor(page, expect) {

        super(page, expect);

    }

    // Enter Full Name
    async enterFullName(name) {

        await this.fullName.fill(name);

    }

    // Enter Email
    async enterEmail(email) {

        await this.email.fill(email);

    }

    // Enter Current Address
    async enterCurrentAddress(address) {

        await this.currentAddress.fill(address);

    }

    // Enter Permanent Address
    async enterPermanentAddress(address) {

        await this.permanentAddress.fill(address);

    }

    // Click Submit Button
    async clickSubmitButton() {

        await this.submitButton.click();

    }

    
async verifyTextBoxDetails(name, email, currentAddress, permanentAddress) {

    // Verify output section
    await this.expect(this.output).toBeVisible();

    // Verify Name
    await this.expect(this.outputName)
        .toContainText(name);

    // Verify Email
    await this.expect(this.outputEmail)
        .toContainText(email);

    // Verify Current Address
    await this.expect(this.outputCurrentAddress)
        .toContainText(currentAddress);

    // Verify Permanent Address
    await this.expect(this.outputPermanentAddress)
        .toContainText(permanentAddress);

    console.log("Text Box details verified successfully");


}
}
