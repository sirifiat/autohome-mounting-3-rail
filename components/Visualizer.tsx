
import React, { useEffect, useRef } from 'react';
import { CANVAS_CONFIG } from '../constants';

interface VisualizerProps {
  panelsPerRow: number;
  rows: number;
}

const Visualizer: React.FC<VisualizerProps> = ({ panelsPerRow, rows }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { panelWidth, panelHeight, gapX, gapY, margin } = CANVAS_CONFIG;

    // Responsive sizing
    const contentWidth = (panelsPerRow * (panelWidth + gapX)) - gapX;
    const contentHeight = (rows * (panelHeight + gapY)) - gapY;

    // Set canvas dimensions
    canvas.width = Math.max(800, contentWidth + (margin * 2));
    canvas.height = Math.max(500, contentHeight + (margin * 2));

    // Clear background
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid helper
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw Layout
    for (let r = 0; r < rows; r++) {
      const startY = margin + (r * (panelHeight + gapY));
      const rowWidth = (panelsPerRow * (panelWidth + gapX)) - gapX;
      
      // Draw 3 Rails
      const railYPositions = [startY + 15, startY + 50, startY + 85];
      railYPositions.forEach(y => {
        ctx.beginPath();
        ctx.moveTo(margin - 15, y);
        ctx.lineTo(margin + rowWidth + 15, y);
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.strokeStyle = CANVAS_CONFIG.railColors;
        ctx.stroke();
      });

      for (let p = 0; p < panelsPerRow; p++) {
        const startX = margin + (p * (panelWidth + gapX));

        // Shadow for panel depth
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(0,0,0,0.1)';
        ctx.shadowOffsetY = 4;

        // Solar Panel
        ctx.fillStyle = CANVAS_CONFIG.panelColor;
        ctx.fillRect(startX, startY, panelWidth, panelHeight);
        
        ctx.shadowBlur = 0; // reset shadow
        ctx.shadowOffsetY = 0;

        ctx.strokeStyle = CANVAS_CONFIG.panelStroke;
        ctx.lineWidth = 1;
        ctx.strokeRect(startX, startY, panelWidth, panelHeight);

        // Internal detail
        ctx.beginPath();
        ctx.moveTo(startX, startY + panelHeight / 2);
        ctx.lineTo(startX + panelWidth, startY + panelHeight / 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.stroke();

        // L-Feet (on each rail)
        railYPositions.forEach(y => {
          ctx.beginPath();
          ctx.arc(startX + panelWidth / 2, y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = CANVAS_CONFIG.lFeetColor;
          ctx.fill();
        });

        // Clamps
        const clampSize = 6;
        // Mid Clamps
        if (p < panelsPerRow - 1) {
          railYPositions.forEach(y => {
            ctx.fillStyle = CANVAS_CONFIG.midClampColor;
            ctx.fillRect(startX + panelWidth + (gapX / 2) - (clampSize / 2), y - (clampSize / 2), clampSize, clampSize);
          });
        }
        // End Clamps
        if (p === 0) {
          railYPositions.forEach(y => {
            ctx.fillStyle = CANVAS_CONFIG.endClampColor;
            ctx.fillRect(startX - 6, y - (clampSize / 2), 4, clampSize);
          });
        }
        if (p === panelsPerRow - 1) {
          railYPositions.forEach(y => {
            ctx.fillStyle = CANVAS_CONFIG.endClampColor;
            ctx.fillRect(startX + panelWidth + 2, y - (clampSize / 2), 4, clampSize);
          });
        }

        // Splice Points (Logic: Every 4 panels)
        if ((p + 1) % 4 === 0 && p !== panelsPerRow - 1) {
          railYPositions.forEach(y => {
            ctx.fillStyle = CANVAS_CONFIG.spliceColor;
            ctx.fillRect(startX + panelWidth + (gapX / 2) - 8, y - 4, 16, 8);
          });
        }
      }

      // Grounding Terminal (End of middle rail)
      if (panelsPerRow > 0) {
        const lastX = margin + (panelsPerRow * (panelWidth + gapX)) - gapX;
        ctx.beginPath();
        ctx.arc(lastX + 18, startY + 50, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = CANVAS_CONFIG.groundingColor;
        ctx.fill();
        ctx.strokeStyle = CANVAS_CONFIG.groundingBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

  }, [panelsPerRow, rows]);

  if (panelsPerRow === 0 || rows === 0) {
      return (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
              <p className="font-medium">Adjust configuration to see visualization</p>
          </div>
      );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="relative w-full overflow-auto bg-slate-100/50 rounded-xl">
        <canvas 
          ref={canvasRef} 
          className="mx-auto block shadow-2xl rounded-lg border border-slate-200"
          style={{ maxWidth: 'none' }}
        />
      </div>
      <div className="flex gap-4 mt-6 flex-wrap justify-center bg-white p-3 rounded-xl border border-slate-200">
        <LegendItem color={CANVAS_CONFIG.lFeetColor} label="L-Feet" />
        <LegendItem color={CANVAS_CONFIG.midClampColor} label="Mid Clamp" />
        <LegendItem color={CANVAS_CONFIG.endClampColor} label="End Clamp" />
        <LegendItem color={CANVAS_CONFIG.spliceColor} label="Rail Splice" />
        <LegendItem color={CANVAS_CONFIG.groundingColor} label="Grounding" />
      </div>
    </div>
  );
};

const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2 px-2">
    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tight">{label}</span>
  </div>
);

export default Visualizer;
