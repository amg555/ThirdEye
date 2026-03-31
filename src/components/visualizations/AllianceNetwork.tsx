import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { AllianceAnalysis } from '../../types';
import { SPEAKER_COLORS } from '../../lib/colors';
import { getInitials } from '../../lib/utils';

interface Props {
  alliance: AllianceAnalysis;
  speakers: string[];
}

interface NodeDatum extends d3.SimulationNodeDatum {
  id: string;
}

interface LinkDatum extends d3.SimulationLinkDatum<NodeDatum> {
  type: string;
  strength: number;
}

const markerColors: Record<string, string> = {
  allies: '#44cc88',
  rivals: '#ff4444',
  neutral: '#4a5568',
  uncertain: '#cc8800',
  subordinate: '#aa66ff',
};

function getSpeakerColorByIndex(name: string, speakers: string[]): string {
  const idx = speakers.indexOf(name);
  return SPEAKER_COLORS[idx % SPEAKER_COLORS.length];
}

export function AllianceNetwork({ alliance, speakers }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 600;
    const height = 360;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', width).attr('height', height);

    // Nodes
    const nodes: NodeDatum[] = speakers.map((s) => ({ id: s }));

    // Links
    const links: LinkDatum[] = alliance.relationships.map((r) => ({
      source: r.personA,
      target: r.personB,
      type: r.type,
      strength: r.strength,
    }));

    // Simulation
    const simulation = d3.forceSimulation<NodeDatum>(nodes)
      .force('link', d3.forceLink<NodeDatum, LinkDatum>(links).id((d) => d.id).distance(130).strength(0.3))
      .force('charge', d3.forceManyBody().strength(-280))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide<NodeDatum>(50));

    // Draw links
    const linkSel = svg.append('g')
      .selectAll<SVGLineElement, LinkDatum>('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => markerColors[d.type] || '#4a5568')
      .attr('stroke-width', (d) => Math.max(1.5, d.strength / 30))
      .attr('stroke-dasharray', (d) =>
        d.type === 'rivals' ? '6,3' : d.type === 'neutral' ? '3,3' : 'none'
      )
      .attr('stroke-opacity', 0.7);

    // Draw node groups
    const nodeG = svg.append('g')
      .selectAll<SVGGElement, NodeDatum>('g')
      .data(nodes)
      .join('g')
      .style('cursor', 'pointer');

    // Drag behavior
    nodeG.call(
      d3.drag<SVGGElement, NodeDatum>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on('drag', (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
    );

    // Circles
    nodeG.append('circle')
      .attr('r', 26)
      .attr('fill', (d) => getSpeakerColorByIndex(d.id, speakers) + '20')
      .attr('stroke', (d) => getSpeakerColorByIndex(d.id, speakers))
      .attr('stroke-width', 2);

    // Initials
    nodeG.append('text')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('font-size', '11px')
      .attr('font-weight', '700')
      .attr('fill', (d) => getSpeakerColorByIndex(d.id, speakers))
      .text((d) => getInitials(d.id));

    // Name labels
    nodeG.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '40px')
      .attr('font-size', '10px')
      .attr('fill', '#c8d0dc')
      .attr('pointer-events', 'none')
      .text((d) => d.id.split(' ')[0]);

    // Tick
    simulation.on('tick', () => {
      linkSel
        .attr('x1', (d) => (d.source as NodeDatum).x ?? 0)
        .attr('y1', (d) => (d.source as NodeDatum).y ?? 0)
        .attr('x2', (d) => (d.target as NodeDatum).x ?? 0)
        .attr('y2', (d) => (d.target as NodeDatum).y ?? 0);

      nodeG.attr('transform', (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
    });

    // Link tooltips via title
    linkSel.append('title').text((d) => {
      const src = typeof d.source === 'object' ? (d.source as NodeDatum).id : String(d.source);
      const tgt = typeof d.target === 'object' ? (d.target as NodeDatum).id : String(d.target);
      return `${src} ↔ ${tgt}\nType: ${d.type}\nStrength: ${d.strength}/100`;
    });

    nodeG.append('title').text((d) => {
      const rels = alliance.relationships.filter(
        (r) => r.personA === d.id || r.personB === d.id
      );
      const lines = rels.map((r) => {
        const other = r.personA === d.id ? r.personB : r.personA;
        return `${other}: ${r.type} (${r.strength}/100)`;
      });
      return `${d.id}\n${lines.join('\n') || 'No direct relationships'}`;
    });

    return () => {
      simulation.stop();
    };
  }, [alliance, speakers]);

  return (
    <div className="bg-[#141824] border border-[#1e2836] rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🤝</span>
        <div>
          <div className="classified-header text-[#4488ff] text-xs">Alliance Mapper</div>
          <h3 className="text-white font-bold text-lg">Alliance Network</h3>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4">
        {[
          { color: '#44cc88', label: 'Allies' },
          { color: '#ff4444', label: 'Rivals', dash: true },
          { color: '#4a5568', label: 'Neutral', dash: true },
          { color: '#cc8800', label: 'Uncertain' },
        ].map(({ color, label, dash }) => (
          <div key={label} className="flex items-center gap-1.5 text-xs text-[#7a8499]">
            <svg width="24" height="8">
              <line
                x1="0" y1="4" x2="24" y2="4"
                stroke={color}
                strokeWidth="2"
                strokeDasharray={dash ? '4,2' : 'none'}
              />
            </svg>
            <span style={{ color }}>{label}</span>
          </div>
        ))}
      </div>

      <div ref={containerRef} className="relative overflow-hidden rounded-lg bg-[#0c0c14]">
        <svg ref={svgRef} className="w-full" style={{ height: '360px' }} />
        <div className="absolute bottom-2 right-2 text-xs text-[#2a3545]">Drag nodes to explore</div>
      </div>

      {/* Factions */}
      {alliance.factions.length > 0 && (
        <div className="mt-5 space-y-3">
          <div className="classified-header text-[#7a8499]">Detected Factions</div>
          {alliance.factions.map((faction, i) => (
            <div key={i} className="bg-[#0c0c14] rounded-lg p-3 border border-[#1e2836]">
              <div className="flex flex-wrap gap-2 mb-2">
                {faction.members.map((m) => (
                  <span
                    key={m}
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: `${getSpeakerColorByIndex(m, speakers)}20`,
                      color: getSpeakerColorByIndex(m, speakers),
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#7a8499]">{faction.sharedPosition}</p>
            </div>
          ))}
        </div>
      )}

      {/* Relationships list */}
      <div className="mt-5 space-y-2">
        <div className="classified-header text-[#7a8499]">Relationship Details</div>
        {alliance.relationships.map((r, i) => (
          <div key={i} className="flex items-start gap-3 bg-[#0c0c14] rounded-lg p-3 border border-[#1e2836]">
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold shrink-0 mt-0.5"
              style={{
                background: `${markerColors[r.type] || '#4a5568'}20`,
                color: markerColors[r.type] || '#4a5568',
              }}
            >
              {r.type}
            </span>
            <div>
              <div className="text-sm text-white font-medium">{r.personA} ↔ {r.personB}</div>
              <div className="text-xs text-[#7a8499] mt-1">Strength: {r.strength}/100</div>
              {r.evidence[0] && (
                <div className="text-xs text-[#7a8499] mt-1 italic">"{r.evidence[0]}"</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {alliance.isolatedMembers.length > 0 && (
        <div className="mt-3 flex items-center gap-2 p-3 bg-[#cc880015] border border-[#cc880030] rounded-lg">
          <span className="text-sm">⚠</span>
          <span className="text-xs text-[#cc8800]">Isolated members (no clear allies):</span>
          {alliance.isolatedMembers.map((m) => (
            <span key={m} className="text-xs text-white font-medium">{m}</span>
          ))}
        </div>
      )}
    </div>
  );
}
