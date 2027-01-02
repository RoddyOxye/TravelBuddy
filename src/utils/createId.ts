// Id único simples (hora atual + parte aleatória), suficiente para dados locais
export const createId = () =>
    `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;