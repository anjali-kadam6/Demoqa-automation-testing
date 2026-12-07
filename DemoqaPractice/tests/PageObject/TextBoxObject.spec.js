
import { BaseClass } from "../BaseLibrary/BaseClass.spec.js";

export class TextBoxObject extends BaseClass {

    constructor(page, expect) {

        super(page, expect);

        // Full Name
        this.fullName = this.page.locator("#userName");

        // Email
        this.email = this.page.locator("#userEmail");

        // Current Address
        this.currentAddress = this.page.locator("#currentAddress");

        // Permanent Address
        this.permanentAddress = this.page.locator("#permanentAddress");

        // Submit Button
        this.submitButton = this.page.locator("#submit");

        // Output Section
        this.output = this.page.locator("#output");

        // Output Name
        this.outputName = this.output.locator("#name");

        // Output Email
        this.outputEmail = this.output.locator("#email");

        // Output Current Address
        this.outputCurrentAddress = this.output.locator("#currentAddress");

        // Output Permanent Address
        this.outputPermanentAddress = this.output.locator("#permanentAddress");

    }

}
