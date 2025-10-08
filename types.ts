
import * as d3 from 'd3';

export interface ChildReference {
    child_id: string;
    rune_hash: string;
    resonance: number;
}

export interface LSMNNode {
    node_id: string;
    mantra: string;
    declaration_hash: string;
    resonance: number;
    children: ChildReference[];
}

export interface NodeObject extends d3.SimulationNodeDatum, Omit<LSMNNode, 'node_id'> {
    id: string;
}

export interface LinkObject extends d3.SimulationLinkDatum<NodeObject> {
    source: string;
    target: string;
}
