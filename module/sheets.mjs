const { HandlebarsApplicationMixin } = foundry.applications.api;
const { api, sheets } = foundry.applications;

export class SystemHeroSheet extends HandlebarsApplicationMixin(sheets.ActorSheetV2) {
    static get defaultOptions() {
        return foundry.utils.mergeObject(super.defaultOptions, {
            classes: ["mass-effect", "sheet", "actor"],
            width: 600,
            height: 600,
            tag: "form",
            form: {
                submitOnChange: true
            },

            
        });
    }
    
    static PARTS = {
        header: {
            template: `systems/test-system/templates/actor/actor-hero-sheet.hbs`
        }
    }
}