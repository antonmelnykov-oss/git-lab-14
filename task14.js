class Character {
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this.#health;
  }

  attack(target) {
    target.takeDamage(this.attackPower);
  }

  takeDamage(damage) {
    this.#health = Math.max(this.#health - damage, 0);
  }

  isAlive() {
    return this.#health > 0;
  }

  showStatus(title) {
    console.log(`${title}: ${this.name}`);
    console.log(`Здоров'я: ${this.health} HP`);
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["меч", "щит", "зілля здоров'я"];
  }

  takeDamage(damage) {
    const shieldBonus = this.inventory.includes("щит") ? 5 : 0;
    super.takeDamage(Math.max(damage - shieldBonus, 0));
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

const player = new Player("Герой");
const monster = new Monster("Гоблін");

console.log("Гра «Битва з монстром»");
console.log(`Інвентар: ${player.inventory.join(", ")}\n`);
player.showStatus("Гравець");
console.log();
monster.showStatus("Монстр");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`\n=== Раунд ${round} ===`);

  console.log("Герой атакує монстра!");
  player.attack(monster);
  console.log(`Здоров'я монстра: ${monster.health} HP`);

  if (monster.isAlive()) {
    console.log("\nМонстр атакує героя!");
    monster.attack(player);
    console.log(`Здоров'я героя: ${player.health} HP`);
  }

  round++;
}

console.log("\n=== Кінець гри ===");

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} переміг героя.`);
}