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

  takeDamage(damage) {
    this.#health -= damage;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  attack(enemy) {
    console.log(`${this.name} б'є ${enemy.name} на ${this.attackPower} шкоди`);
    enemy.takeDamage(this.attackPower);
  }

  showStatus() {
    console.log(`${this.name} — ${this.#health} HP`);
  }

  isAlive() {
    return this.#health > 0;
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["меч", "щит", "зілля здоров'я"];
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

const player = new Player("Артур");
const monster = new Monster("Орк");

console.log("Бій починається!\n");
player.showStatus();
console.log("Інвентар:", player.inventory.join(", "));
monster.showStatus();
console.log("");

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`Раунд ${round}:`);

  player.attack(monster);
  monster.showStatus();

  if (!monster.isAlive()) break;

  monster.attack(player);
  player.showStatus();

  console.log("");
  round++;
}

console.log("\nКінець гри:");
if (player.isAlive()) {
  console.log(`Перемога! ${player.name} переміг!`);
} else {
  console.log(`Поразка... ${monster.name} виявився сильнішим.`);
}
