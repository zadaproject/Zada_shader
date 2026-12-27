import { world, system } from "@minecraft/server";

const COPPER_BLOCKS = [
  "minecraft:copper_torch",
  "minecraft:copper_wall_torch",
  "minecraft:copper_lantern"
];

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const dim = player.dimension;
    const cx = Math.floor(player.location.x);
    const cy = Math.floor(player.location.y);
    const cz = Math.floor(player.location.z);

    for (let x = cx - 6; x <= cx + 6; x++) {
      for (let y = cy - 3; y <= cy + 4; y++) {
        for (let z = cz - 6; z <= cz + 6; z++) {
          let block;
          try {
            block = dim.getBlock({ x, y, z });
          } catch {
            continue;
          }
          if (!block) continue;
          if (COPPER_BLOCKS.includes(block.typeId)) {
            try {
              dim.spawnParticle("zada:copper_glow", {
                x: x + 0.5,
                y: y + 0.6,
                z: z + 0.5
              });
            } catch {}
          }
        }
      }
    }
  }
}, 10);a
