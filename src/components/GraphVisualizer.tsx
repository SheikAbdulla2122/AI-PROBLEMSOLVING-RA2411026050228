import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Edge } from '../types';

interface GraphVisualizerProps {
  edges: Edge[];
  nodes: string[];
  path?: string[] | null;
  startNode?: string;
  goalNode?: string;
  algorithm?: 'bfs' | 'dfs';
  height?: number;
}

const GraphVisualizer: React.FC<GraphVisualizerProps> = ({ 
  edges, 
  nodes, 
  path, 
  startNode, 
  goalNode, 
  algorithm,
  height = 400
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 600;
    const isSmall = height < 300;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();
    
    // Set background to black
    svg.style("background-color", "#000000");

    if (nodes.length === 0) return;

    // Create a copy of links for the simulation to modify
    const simulationLinks = edges.map((e, index) => ({ 
      source: e.u, 
      target: e.v, 
      u: e.u, 
      v: e.v,
      id: `e${index}` 
    }));

    const simulation = d3.forceSimulation<any>(nodes.map(id => ({ id })))
      .force("link", d3.forceLink<any, any>(simulationLinks).id(d => d.id).distance(isSmall ? 80 : 120))
      .force("charge", d3.forceManyBody().strength(isSmall ? -200 : -400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(isSmall ? 20 : 40));

    const linkGroup = svg.append("g").attr("class", "links");
    
    const link = linkGroup.selectAll("line")
      .data(simulationLinks)
      .join("line")
      .attr("stroke", "#444444")
      .attr("stroke-opacity", 0.8)
      .attr("stroke-width", isSmall ? 1 : 2);

    // Highlight path links
    if (path && path.length > 1) {
      const pathLinks: {u: string, v: string}[] = [];
      for (let i = 0; i < path.length - 1; i++) {
        pathLinks.push({ u: path[i], v: path[i+1] });
      }

      link.filter((d: any) => {
        return pathLinks.some(pl => 
          (pl.u === d.u && pl.v === d.v) || (pl.u === d.v && pl.v === d.u)
        );
      })
      .attr("stroke", algorithm === 'bfs' ? "#34D399" : "#FB923C")
      .attr("stroke-width", 4)
      .attr("stroke-opacity", 1);
    }

    const node = svg.append("g")
      .selectAll("g")
      .data(nodes.map(id => ({ id })))
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended));

    node.append("circle")
      .attr("r", isSmall ? 12 : 20)
      .attr("fill", (d: any) => {
        if (d.id === startNode) return "#34D399"; // Green for start
        if (d.id === goalNode) return "#FB923C";  // Orange for goal
        if (path?.includes(d.id)) return algorithm === 'bfs' ? "#E0FF00" : "#E0FF00";
        return "#1A1A1A";
      })
      .attr("stroke", "#FFFFFF")
      .attr("stroke-width", 1);

    node.append("text")
      .text((d: any) => d.id)
      .attr("text-anchor", "middle")
      .attr("dy", ".35em")
      .attr("font-size", isSmall ? "8px" : "12px")
      .attr("font-weight", "bold")
      .attr("fill", (d: any) => {
        if (d.id === startNode || d.id === goalNode || path?.includes(d.id)) return "#000000";
        return "#FFFFFF";
      });

    simulation.on("tick", () => {
      link
        .attr("x1", d => (d as any).source.x)
        .attr("y1", d => (d as any).source.y)
        .attr("x2", d => (d as any).target.x)
        .attr("y2", d => (d as any).target.y);

      node
        .attr("transform", d => `translate(${(d as any).x},${(d as any).y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, [nodes, edges, path, algorithm, startNode, goalNode]);

  return (
    <div ref={containerRef} className="w-full bg-white border border-[#D1D1D1] rounded-sm overflow-hidden relative" style={{ height: `${height}px` }}>
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded border border-[#D1D1D1] text-[10px] uppercase font-bold">
           <span className="w-2 h-2 rounded-full bg-[#34D399]"></span> Start
        </div>
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded border border-[#D1D1D1] text-[10px] uppercase font-bold">
           <span className="w-2 h-2 rounded-full bg-[#FB923C]"></span> Goal
        </div>
      </div>
      <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};

export default GraphVisualizer;
