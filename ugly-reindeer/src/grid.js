// Shared grid and palette.
export const COL = ['brown', 'tan', 'red', 'green', 'yellow', 'white', 'black', 'pink'];
export const HEX = [0x9c4218, 0xe2ab62, 0xd80f16, 0x0f8a35, 0xffbe0a, 0xf7f1e8, 0x2c1712, 0xf98cc4];
export const NX = 48, NY = 42, NZ = 32, OX = 24, OZ = 14;      // grid size and where x=0, z=0 sit
export const id = (x, y, z) => (x + OX) + NX * (y + NY * (z + OZ));
export const pos = i => [i % NX - OX, Math.floor(i / NX) % NY, Math.floor(i / NX / NY) - OZ];
