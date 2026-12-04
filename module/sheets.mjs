const { HandlebarsApplicationMixin } = foundry.applications.api;
const { api, sheets } = foundry.applications;

export class SystemHeroSheet extends HandlebarsApplicationMixin(sheets.ActorSheetV2) {
    static DEFAULT_OPTIONS = {
        classes: ["test-system", "sheet", "actor"],
        width: 600,
        height: 600,
        tag: "form",
        form: {
            submitOnChange: true,
            handler: this.handleSubmit
        }
    }
    
    static PARTS = {
        header: {
            template: `systems/test-system/templates/actor/actor-hero-sheet.hbs`
        }
    }

    static async handleSubmit(event, form, formData, submitOptions={}){
        console.log(this, event, form, formData, submitOptions)
        const {updateData, ...updateOptions} = submitOptions;
        const submitData = this._prepareSubmitData(event, form, formData, updateData)
        console.log(await this._processSubmitData(event, form, submitData, updateOptions))
    }
}

    // return foundry.utils.expandObject(formData.object);

    // _prepareSubmitData(event, form, formData, updateData){
    //     console.log(this, event, form, formData, updateData)
    // }

