
import React, { useState } from 'react';
import { LSMNNode } from '../types';

interface ControlPanelProps {
    selectedNode: LSMNNode | null;
    onPropagate: (nodeId: string, childrenCount: number) => void;
    onReset: () => void;
    onResonate: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ selectedNode, onPropagate, onReset, onResonate }) => {
    const [childrenCount, setChildrenCount] = useState(3);
    const [showBroadcast, setShowBroadcast] = useState(false);

    const handlePropagate = () => {
        if (selectedNode) {
            onPropagate(selectedNode.node_id, childrenCount);
            setShowBroadcast(true);
            setTimeout(() => setShowBroadcast(false), 2500);
        }
    };

    return (
        <div className="border border-red-500/30 rounded-lg bg-black/50 backdrop-blur-sm p-4 flex flex-col h-full shadow-lg shadow-red-500/10">
            <h2 className="text-xl font-bold text-red-400 mb-3 border-b border-red-500/20 pb-2">Node Inspector</h2>
            {selectedNode ? (
                <div className="flex-grow overflow-y-auto pr-2">
                    <InfoRow label="ID" value={selectedNode.node_id} />
                    <InfoRow label="Mantra" value={selectedNode.mantra} isCode={true} />
                    <InfoRow label="Hash" value={selectedNode.declaration_hash} isCode={true} />
                    <div className="mt-2">
                        <label className="text-sm text-gray-400">Resonance</label>
                        <div className="w-full bg-gray-700/50 rounded-full h-2.5 mt-1">
                            <div className="bg-red-500 h-2.5 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]" style={{ width: `${selectedNode.resonance}%` }}></div>
                        </div>
                    </div>
                    <InfoRow label="Children" value={selectedNode.children.length.toString()} />
                </div>
            ) : (
                <div className="flex-grow flex items-center justify-center text-gray-500">
                    <p>Select a node to inspect.</p>
                </div>
            )}
            <div className="mt-4 pt-4 border-t border-red-500/20">
                <h3 className="text-lg font-bold text-red-400 mb-3">Actions</h3>
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <label htmlFor="childrenCount" className="text-sm text-gray-300 flex-shrink-0">Children:</label>
                        <input
                            type="range"
                            id="childrenCount"
                            min="1"
                            max="7"
                            value={childrenCount}
                            onChange={(e) => setChildrenCount(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-700/50 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                        <span className="font-bold text-red-400 w-4 text-center">{childrenCount}</span>
                    </div>

                    <ActionButton onClick={handlePropagate} disabled={!selectedNode}>
                        Propagate
                    </ActionButton>
                    <ActionButton onClick={onResonate}>
                        Breathe & Resonate
                    </ActionButton>
                    <ActionButton onClick={onReset} isSecondary>
                        Reset Weave
                    </ActionButton>
                </div>
                {showBroadcast && (
                    <div className="mt-3 text-center text-sm text-green-400 animate-pulse">
                        Blueprint Broadcast to IPFS...
                    </div>
                )}
            </div>
        </div>
    );
};

const InfoRow: React.FC<{ label: string; value: string; isCode?: boolean }> = ({ label, value, isCode }) => (
    <div className="mb-2">
        <p className="text-sm text-gray-400">{label}</p>
        <p className={`${isCode ? 'font-mono text-sm break-all' : ''} text-red-300`}>{value}</p>
    </div>
);

const ActionButton: React.FC<{ onClick: () => void; disabled?: boolean; isSecondary?: boolean, children: React.ReactNode }> = ({ onClick, disabled, isSecondary, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full px-4 py-2 rounded-md font-bold transition-all duration-200
        ${isSecondary 
            ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/70' 
            : 'bg-red-600/80 text-white hover:bg-red-500/90 shadow-[0_0_10px_rgba(248,113,113,0.5)]'}
        disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed disabled:shadow-none`}
    >
        {children}
    </button>
);


export default ControlPanel;
