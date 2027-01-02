// Uma atividade num dia da viagem
export type Activity = {
    id: string;
    date: string; // dia da viagem, 'AAAA-MM-DD'
    time: string; // hora de início, 'HH:MM'
    title: string;
    durationMinutes: number;
    cost: number; // em euros (0 = gratuito)
};

// Um item da lista "Antes de sair"
export type ChecklistItem = {
    id: string;
    text: string;
    done: boolean;
};

export type Trip = {
    id: string;
    destination: string;
    startDate: string; // 'AAAA-MM-DD'
    endDate: string; // 'AAAA-MM-DD'
    budget: number; // em euros
    activities: Activity[];
    checklist: ChecklistItem[];
};