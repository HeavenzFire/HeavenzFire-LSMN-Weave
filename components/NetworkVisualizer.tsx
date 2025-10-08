
import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { NodeObject, LinkObject } from '../types';

interface NetworkVisualizerProps {
    nodes: NodeObject[];
    links: LinkObject[];
    onNodeClick: (node: NodeObject) => void;
}

const NetworkVisualizer: React.FC<NetworkVisualizerProps> = ({ nodes, links, onNodeClick }) => {
    const svgRef = useRef<SVGSVGElement | null>(null);
    const simulationRef = useRef<d3.Simulation<NodeObject, LinkObject>>();

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        const width = svg.node()?.getBoundingClientRect().width || 800;
        const height = svg.node()?.getBoundingClientRect().height || 600;

        const link = svg.select<SVGGElement>(".links")
            .selectAll<SVGLineElement, LinkObject>("line");

        const node = svg.select<SVGGElement>(".nodes")
            .selectAll<SVGGElement, NodeObject>("g");
        
        const resonanceScale = d3.scaleLinear().domain([0, 100]).range([5, 20]);

        if (!simulationRef.current) {
            simulationRef.current = d3.forceSimulation<NodeObject>()
                .force("link", d3.forceLink<NodeObject, LinkObject>().id(d => d.id).distance(60).strength(0.5))
                .force("charge", d3.forceManyBody().strength(-200))
                .force("center", d3.forceCenter(width / 2, height / 2))
                .force("collide", d3.forceCollide<NodeObject>().radius(d => resonanceScale(d.resonance) + 5).strength(0.8));
        }
        const simulation = simulationRef.current;
        
        const linkElements = link.data(links, (d) => `${(d.source as NodeObject).id}-${(d.target as NodeObject).id}`);
        linkElements.exit().remove();
        const linkEnter = linkElements.enter().append("line")
            .attr("stroke-width", 1)
            .attr("stroke", "rgba(248, 113, 113, 0.3)");

        const nodeElements = node.data(nodes, d => d.id);
        nodeElements.exit().remove();
        
        const nodeEnter = nodeElements.enter().append("g")
            .attr("cursor", "pointer")
            .on("click", (event, d) => onNodeClick(d))
            .call(d3.drag<SVGGElement, NodeObject>()
                .on("start", (event, d) => {
                    if (!event.active) simulation.alphaTarget(0.3).restart();
                    d.fx = d.x;
                    d.fy = d.y;
                })
                .on("drag", (event, d) => {
                    d.fx = event.x;
                    d.fy = event.y;
                })
                .on("end", (event, d) => {
                    if (!event.active) simulation.alphaTarget(0);
                    d.fx = null;
                    d.fy = null;
                }));
        
        nodeEnter.append("circle")
            .attr("r", d => resonanceScale(d.resonance))
            .attr("fill", "#1a1a1a")
            .attr("stroke", "#f87171")
            .attr("stroke-width", 1.5)
            .style("filter", "drop-shadow(0 0 4px #f87171)");

        nodeEnter.append("circle")
            .attr("r", d => resonanceScale(d.resonance) / 3)
            .attr("fill", "#fca5a5")
            .style("pointer-events", "none");

        // Update existing node circles
        nodeElements.select<SVGCircleElement>("circle:nth-of-type(1)")
            .transition().duration(200)
            .attr("r", d => resonanceScale(d.resonance));
            
        nodeElements.select<SVGCircleElement>("circle:nth-of-type(2)")
            .transition().duration(200)
            .attr("r", d => resonanceScale(d.resonance) / 3);
            
        simulation.nodes(nodes);
        simulation.force<d3.ForceLink<NodeObject, LinkObject>>("link")?.links(links);

        simulation.on("tick", () => {
            linkEnter.merge(linkElements)
                .attr("x1", d => (d.source as NodeObject).x!)
                .attr("y1", d => (d.source as NodeObject).y!)
                .attr("x2", d => (d.target as NodeObject).x!)
                .attr("y2", d => (d.target as NodeObject).y!);

            nodeEnter.merge(nodeElements)
                .attr("transform", d => `translate(${d.x}, ${d.y})`);
        });

        simulation.alpha(1).restart();

    }, [nodes, links, onNodeClick]);

    return (
        <svg ref={svgRef} width="100%" height="100%">
            <g className="links"></g>
            <g className="nodes"></g>
        </svg>
    );
};

export default NetworkVisualizer;
