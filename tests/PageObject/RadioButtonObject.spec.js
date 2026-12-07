
import { BaseClass } from "../BaseLibrary/BaseClass.spec.js";

export class RadioButtonObject extends BaseClass {

    constructor(page, expect) {

        super(page, expect);

        // Yes Radio Button
        this.yesRadioButton = this.page.locator("#yesRadio");

        // Impressive Radio Button
        this.impressiveRadioButton = this.page.locator("#impressiveRadio");

        // No Radio Button
        this.noRadioButton = this.page.locator("#noRadio");

        // Result Message
        this.resultMessage = this.page.locator(".text-success");

        // Labels of Radio Buttons
        this.yesLabel = this.page.locator("label[for='yesRadio']");

        this.impressiveLabel = this.page.locator("label[for='impressiveRadio']");

        this.noLabel = this.page.locator("label[for='noRadio']");

    }

}
