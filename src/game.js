import { Player } from './models/player.js';
import { Creature } from './models/creature.js';
import { Habit } from './models/habit.js';

export class Game {
    constructor() {
        // Initialize with some mock data
        this.player = { id: 'player1', name: 'Jules' };
        this.creature = {
            id: 'creature1',
            name: 'Sparky',
            level: 1,
            stats: { hp: 100, attack: 10, defense: 10, speed: 10 },
            evolutionStage: 'baby',
            personality: { bravery: 0, curiosity: 0, kindness: 0 }
        };
        this.habits = [];
    }

    addHabit(type, value) {
        const habit = { type, value, date: new Date() };
        this.habits.push(habit);
        this.evolveCreature(habit);
    }

    evolveCreature(habit) {
        // Simple evolution logic for now
        switch (habit.type) {
            case 'exercise':
                this.creature.stats.attack += habit.value;
                this.creature.personality.bravery += habit.value;
                break;
            case 'productivity':
                this.creature.stats.defense += habit.value;
                this.creature.personality.curiosity += habit.value;
                break;
            case 'sleep':
                this.creature.stats.hp += habit.value;
                this.creature.personality.kindness += habit.value;
                break;
        }
        console.log(`${this.creature.name} evolved!`, this.creature);
    }

    update() {
        // Game logic to be updated each frame would go here
    }

    render(ctx) {
        // Clear canvas
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

        // Draw creature info
        ctx.fillStyle = 'white';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'left';

        let y = 50;
        ctx.fillText(`Creature: ${this.creature.name} (Lvl ${this.creature.level})`, 50, y);
        y += 40;
        ctx.fillText(`HP: ${this.creature.stats.hp}`, 50, y);
        y += 40;
        ctx.fillText(`Attack: ${this.creature.stats.attack}`, 50, y);
        y += 40;
        ctx.fillText(`Defense: ${this.creature.stats.defense}`, 50, y);
        y += 40;
        ctx.fillText(`Bravery: ${this.creature.personality.bravery}`, 50, y);
        y += 40;
        ctx.fillText(`Curiosity: ${this.creature.personality.curiosity}`, 50, y);
        y += 40;
        ctx.fillText(`Kindness: ${this.creature.personality.kindness}`, 50, y);
    }
}
