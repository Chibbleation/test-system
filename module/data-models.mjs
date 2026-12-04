const { HTMLField, SchemaField, NumberField, StringField, FilePathField, ArrayField } = foundry.data.fields;

/* -------------------------------------------- */
/*  Actor Models                                */
/* -------------------------------------------- */

class ActorDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return{
            resources: new SchemaField({
                health: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 10}),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 10})
                }),
                power: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 1}),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 3})
                })
            })
        };
    }
}

class ImportantActorDataModel extends ActorDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            background: new SchemaField({
                biography: new HTMLField({ required: true, blank: true}),
                hairColor: new StringField({ required: true, blank: true})
            })
        };
    }
}

export class HeroDataModel extends ImportantActorDataModel {
    static defineSchema() {
        return{
            ...super.defineSchema(),
            goodness: new SchemaField({
                value: new NumberField({ required: true, integer: true, min: 0, initial: 5}),
                max: new NumberField ({ required: true, integer: true, min: 0, initial: 5})
            }),
            progress: new NumberField ({ required: true, integer: true, min: 0, initial: 5, max: 30}),
            level: new NumberField ({ required: true, integer: true, min: 0, initial: 3, max: 30})
        };
    }
    prepareDerivedData(){
         super.prepareDerivedData();
         console.log(`Level is ${this.level}, progress is ${this.progress}`)
         this.level = Math.floor(this.progress / 5);
    }
}

export class VillainDataModel extends ImportantActorDataModel {
    static defineSchema() {
        return{
            ...super.defineSchema(),
            wickedness: new SchemaField({
                value: new NumberField({ required: true, integer: true, min: 0, initial: 100 })
            })
        };
    }
}

export class PawnDataModel extends ActorDataModel {}

/* -------------------------------------------- */
/*  Item Models                                 */
/* -------------------------------------------- */

class ItemDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return{
            rarity: new StringField({
                required: true,
                blank: false,
                option: ["common", "uncommon", "rare", "legendary"],
                initial: "common"
            }),
            price: new NumberField({ required: true, integer: true, min: 0, initial: 20})
        };
    }
}

export class WeaponDataModel extends ItemDataModel {
    static defineSchema(){
        return{
            ...super.defineSchema(),
            damage: new NumberField({ required: true, integer: true, positive: true, initial: 5 })
        };
    }
}

export class SpellDataModel extends ItemDataModel {
    static defineSchema(){
        return{
            ...super.defineSchema(),
            cost: new NumberField({ required: true, integer: true, positive: true, initial: 2})
        };
    }
}