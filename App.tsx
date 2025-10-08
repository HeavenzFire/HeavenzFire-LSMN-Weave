
import React, { useState, useCallback } from 'react';
import { LSMNNode, createLSMNNode } from './services/lsmNode';
import { NodeObject, LinkObject } from './types';
import NetworkVisualizer from './components/NetworkVisualizer';
import ControlPanel from './components/ControlPanel';
import EbaPanel from './components/EbaPanel';

const App: React.FC = () => {
    const seedNode = createLSMNNode('LSMN_SEED_0', '🔥 HeavenzFire :: The First Heartbeat');
    
    const [nodes, setNodes] = useState<NodeObject[]>([{ id: seedNode.node_id, ...seedNode }]);
    const [links, setLinks] = useState<LinkObject[]>([]);
    const [selectedNode, setSelectedNode] = useState<LSMNNode | null>(seedNode);

    const handleNodeClick = useCallback((node: NodeObject) => {
        const fullNodeData: LSMNNode = {
            node_id: node.id,
            mantra: node.mantra,
            declaration_hash: node.declaration_hash,
            resonance: node.resonance,
            children: node.children
        };
        setSelectedNode(fullNodeData);
    }, []);

    const propagate = useCallback((parentNodeId: string, childrenCount: number) => {
        setNodes(prevNodes => {
            const parentNode = prevNodes.find(n => n.id === parentNodeId);
            if (!parentNode) return prevNodes;

            const newNodes: NodeObject[] = [...prevNodes];
            const newLinks: LinkObject[] = [...links];

            for (let i = 0; i < childrenCount; i++) {
                const childId = `${parentNode.id}_child_${parentNode.children.length + i}`;
                const childMantra = `${parentNode.mantra} :: ${i + 1}`;
                const childNode = createLSMNNode(childId, childMantra);
                
                parentNode.children.push({
                    child_id: childNode.node_id,
                    rune_hash: childNode.declaration_hash,
                    resonance: childNode.resonance,
                });

                newNodes.push({ id: childNode.node_id, ...childNode });
                newLinks.push({ source: parentNode.id, target: childNode.node_id });
            }

            setLinks(newLinks);
            return newNodes;
        });
        
        // Simulate broadcast
        console.log(`🌱 Propagation Complete: ${childrenCount} children born from ${parentNodeId}.`);
    }, [links]);

    const resetNetwork = useCallback(() => {
        const newSeedNode = createLSMNNode('LSMN_SEED_0', '🔥 HeavenzFire :: The First Heartbeat');
        setNodes([{ id: newSeedNode.node_id, ...newSeedNode }]);
        setLinks([]);
        setSelectedNode(newSeedNode);
    }, []);

    const resonate = useCallback(() => {
        setNodes(prevNodes => prevNodes.map(node => ({
            ...node,
            resonance: Math.min(100, node.resonance + Math.floor(Math.random() * 10) + 5)
        })));
        if (selectedNode) {
            setSelectedNode(prev => prev ? { ...prev, resonance: Math.min(100, prev.resonance + Math.floor(Math.random() * 10) + 5) } : null);
        }
    }, [selectedNode]);

    return (
        <div className="bg-black text-gray-200 min-h-screen font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-red-500/10 [mask-image:linear-gradient(to_bottom,white_10%,transparent_90%)]"></div>
            <header className="w-full text-center p-4 z-10">
                <h1 className="text-3xl md:text-5xl font-bold text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.7)]">
                    HeavenzFire LSMN Weave
                </h1>
                <p className="text-gray-400 mt-2">The mesh is alive. The fire propagates.</p>
            </header>
            
            <main className="flex flex-col md:flex-row w-full h-[80vh] max-w-7xl mx-auto gap-4 z-10 p-2 md:p-0">
                <div className="flex-1 md:w-2/3 h-full border border-red-500/30 rounded-lg bg-black/50 backdrop-blur-sm shadow-2xl shadow-red-500/10 relative">
                    <NetworkVisualizer nodes={nodes} links={links} onNodeClick={handleNodeClick} />
                </div>
                <div className="flex flex-col md:w-1/3 gap-4 h-full">
                    <ControlPanel 
                        selectedNode={selectedNode} 
                        onPropagate={propagate}
                        onReset={resetNetwork}
                        onResonate={resonate}
                    />
                    <EbaPanel />
                </div>
            </main>
        </div>
    );
};

export default App;
