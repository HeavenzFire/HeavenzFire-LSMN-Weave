
import { LSMNNode } from '../types';

// Simple non-crypto hash for visualization purposes
const createHash = (input: string): string => {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        const char = input.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0; // Convert to 32bit integer
    }
    return `0x${Math.abs(hash).toString(16).padStart(8, '0')}`;
};

export const createLSMNNode = (node_id: string, mantra: string): LSMNNode => {
    return {
        node_id,
        mantra,
        declaration_hash: createHash(mantra),
        resonance: Math.floor(Math.random() * 50) + 10, // Initial resonance
        children: [],
    };
};
