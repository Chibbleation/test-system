export class SystemActor extends Actor {
    async applyDamage(damage) {
        damage = Math.round(Math.max(1, damage));

        const { value } = this.system.resources.health;
        await this.update({ "system.resources.health.value": value - damage });
        
        await ChatMessage.implementation.create({
            content: `${this.name} took ${damage} damage!`
        });
    }

    async recoverHealth(damage) {
        damage = Math.round(Math.max(1, damage));
        const { value } = this.system.resources.health;
        await this.update({ "system.resources.health.value": value + damage});

        await ChatMessage.implementation.create({
            content: `${this.name} recovered ${damage} health!`
        });
    }

    prepareDerivedData() {
        super.prepareDerivedData();
        const { health } = this.system.resources;
        health.value = Math.clamp(health.value, health.min, health.max);
    }
}

// Needed to add ".system" to any "this.price" call
export class SystemItem extends Item {
    get isFree() {
        console.log("Comparing " + this.system.price + " to 1")
        return this.system.price < 1;
    }
}