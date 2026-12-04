import { SystemActor, SystemItem } from "./module/documents.mjs";
import { HeroDataModel, VillainDataModel, PawnDataModel, WeaponDataModel, SpellDataModel } from "./module/data-models.mjs";
import { SystemHeroSheet } from "./module/sheets.mjs";

Hooks.once("init", () => {

    foundry.documents.collections.Actors.unregisterSheet("core", foundry.appv1.sheets.ActorSheet);
    foundry.documents.collections.Actors.registerSheet("test-system", SystemHeroSheet, {
        types: ["hero"],
        makeDefault: true,
    });


    CONFIG.Actor.documentClass = SystemActor;
    CONFIG.Item.documentClass = SystemItem;
    
    CONFIG.Item.dataModels = {
        weapon: WeaponDataModel,
        spell: SpellDataModel
    };
    CONFIG.Actor.dataModels = {
        hero: HeroDataModel,
        villain: VillainDataModel,
        pawn: PawnDataModel
    }



    CONFIG.Actor.trackableAttributes = {
        hero: {
            bar: ["resources.health", "resources.power", "goodness"],
            value: ["progress"]
        },
        pawn: {
            bar: ["resources.health", "resources.power"],
            value: []
        }
    };
});