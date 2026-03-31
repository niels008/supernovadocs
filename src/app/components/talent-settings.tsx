import React from 'react';
import { ArrowLeft, Info, HelpCircle, Save, RotateCcw, Plus, Minus, Settings } from 'lucide-react';
import { QuantitySelector } from './yds-quantity-selector';
import { TextField } from './yds-text-field';

/**
 * Enhanced Talent Settings view for configuring the 9-Box Grid.
 * Strictly adheres to the Youforce Design System (YDS) Guidelines.md.
 * Only uses semantic tokens from the Themes collection.
 */

interface GridCell {
    name: string;
    description: string;
}

interface DashboardConfig {
  rows: number;
  cols: number;
  xAxisLabel: string;
  yAxisLabel: string;
  colLabels: string[];
  rowLabels: string[];
  gridCells: GridCell[];
}

interface TalentSettingsProps {
  config: DashboardConfig;
  onSave: (config: DashboardConfig) => void;
  onBack: () => void;
}

export const TalentSettings = ({ config, onSave, onBack }: TalentSettingsProps) => {
  const [localConfig, setLocalConfig] = React.useState<DashboardConfig>(config);

  const handleRowsChange = (val: number) => {
    const newRows = Math.min(6, Math.max(2, val));
    const newGridCells = [...localConfig.gridCells];
    const targetSize = newRows * localConfig.cols;
    
    if (newGridCells.length < targetSize) {
        while (newGridCells.length < targetSize) {
            newGridCells.push({ name: `Vak ${newGridCells.length + 1}`, description: "" });
        }
    } else {
        newGridCells.splice(targetSize);
    }

    setLocalConfig(prev => ({ 
        ...prev, 
        rows: newRows,
        rowLabels: Array.from({ length: newRows }, (_, i) => prev.rowLabels[i] || `Level ${i + 1}`),
        gridCells: newGridCells
    }));
  };

  const handleColsChange = (val: number) => {
    const newCols = Math.min(6, Math.max(2, val));
    const newGridCells = [];
    
    // Remap grid cells to maintain position if possible
    for (let r = 0; r < localConfig.rows; r++) {
        for (let c = 0; c < newCols; c++) {
            const oldIdx = r * localConfig.cols + c;
            if (c < localConfig.cols && localConfig.gridCells[oldIdx]) {
                newGridCells.push(localConfig.gridCells[oldIdx]);
            } else {
                newGridCells.push({ name: `Vak ${newGridCells.length + 1}`, description: "" });
            }
        }
    }

    setLocalConfig(prev => ({ 
        ...prev, 
        cols: newCols,
        colLabels: Array.from({ length: newCols }, (_, i) => prev.colLabels[i] || `Level ${i + 1}`),
        gridCells: newGridCells
    }));
  };

  const updateCell = (index: number, field: keyof GridCell, value: string) => {
    const newCells = [...localConfig.gridCells];
    newCells[index] = { ...newCells[index], [field]: value };
    setLocalConfig(prev => ({ ...prev, gridCells: newCells }));
  };

  const handleReset = () => {
    setLocalConfig(config);
  };

  return (
    <div className="bg-[var(--theme-ref-fill-default-muted)] font-['Open_Sans',sans-serif]">
      <main className="max-w-5xl mx-auto py-12 px-6 space-y-8">
        
        {/* Top Header */}
        <div className="flex items-center justify-between">
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-[var(--theme-ref-text-emphasis)] hover:underline text-sm font-medium cursor-pointer transition-all"
            >
                <ArrowLeft size={16} />
                <span>Terug naar dashboard</span>
            </button>
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[var(--theme-ref-text-secondary)] hover:bg-[var(--theme-ref-fill-default-muted)] transition-all cursor-pointer"
                >
                    <RotateCcw size={16} />
                    <span>Herstellen</span>
                </button>
                <button 
                    onClick={() => onSave(localConfig)}
                    className="flex items-center gap-2 bg-[var(--theme-ref-fill-primary-enabled)] text-[var(--theme-ref-text-inverse)] px-6 py-2 rounded-lg text-xs font-bold shadow-sm hover:bg-[var(--theme-ref-fill-primary-hover)] transition-all cursor-pointer"
                >
                    <Save size={16} />
                    <span>Opslaan</span>
                </button>
            </div>
          </div>

        {/* Dimensions Section */}
        <section key="section-dimensions" className="bg-[var(--theme-ref-fill-default-enabled)] rounded-[var(--radius-card)] border border-[var(--theme-ref-border-moderate)] shadow-elevation-sm overflow-hidden">
            <div className="p-8 border-b border-[var(--theme-ref-border-moderate)] flex items-center justify-between bg-[var(--theme-ref-fill-default-enabled)]">
                <div className="flex items-center">
                    <div className="space-y-0.5">
                        <h2 className="text-lg font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]">Grid Afmetingen</h2>
                        <p className="text-[10px] text-[var(--theme-ref-text-secondary)] font-medium uppercase tracking-wider">Configureer de afmetingen en labels van uw 9-Box Grid</p>
                    </div>
                </div>
            </div>
            
            <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <div className="space-y-4">
                        <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-wider">Aantal Rijen (Y-as)</label>
                        <QuantitySelector 
                            value={localConfig.rows}
                            onChange={handleRowsChange}
                            min={2}
                            max={6}
                        />
                        <p className="text-xs text-[var(--theme-ref-text-secondary)] italic">Min: 2, Max: 6</p>
                    </div>

                    <div className="space-y-4">
                        <label className="text-xs font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-wider">Aantal Kolommen (X-as)</label>
                        <QuantitySelector 
                            value={localConfig.cols}
                            onChange={handleColsChange}
                            min={2}
                            max={6}
                        />
                        <p className="text-xs text-[var(--theme-ref-text-secondary)] italic">Min: 2, Max: 6</p>
                    </div>
                </div>

                <div className="bg-[var(--theme-ref-fill-default-muted)] rounded-2xl border border-[var(--theme-ref-border-moderate)] p-8 flex flex-col items-center justify-center space-y-4">
                    <p className="text-xs font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-widest">Live Voorbeeld</p>
                    <div 
                        className="grid gap-2 w-full max-w-[240px] aspect-square"
                        style={{ 
                            gridTemplateColumns: `repeat(${localConfig.cols}, 1fr)`,
                            gridTemplateRows: `repeat(${localConfig.rows}, 1fr)`
                        }}
                    >
                        {Array.from({ length: localConfig.rows * localConfig.cols }).map((_, i) => (
                            <div key={`preview-cell-${i}`} className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-md flex items-center justify-center text-[10px] font-bold text-[var(--theme-ref-text-disabled)]">
                                {i + 1}
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-[var(--theme-ref-text-secondary)] font-medium text-center px-4">
                        {localConfig.rows} &times; {localConfig.cols} matrix ({localConfig.rows * localConfig.cols} vakken totaal)
                    </p>
                </div>
            </div>
        </section>

        {/* Labels Section */}
        <section key="section-labels" className="bg-[var(--theme-ref-fill-default-enabled)] rounded-[var(--radius-card)] border border-[var(--theme-ref-border-moderate)] shadow-elevation-sm overflow-hidden">
            <div className="p-8 border-b border-[var(--theme-ref-border-moderate)] flex items-center gap-3">
                <h2 className="text-lg font-['Open_Sans'] font-bold text-[var(--theme-ref-text-default)]">As & Vak Labels</h2>
            </div>
            
            <div className="p-10 space-y-12">
                {/* Axis Labels */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <TextField 
                        label="X-As Label (Horizontaal)"
                        value={localConfig.xAxisLabel}
                        onChange={(e) => setLocalConfig(prev => ({ ...prev, xAxisLabel: e.target.value }))}
                    />
                    <TextField 
                        label="Y-As Label (Verticaal)"
                        value={localConfig.yAxisLabel}
                        onChange={(e) => setLocalConfig(prev => ({ ...prev, yAxisLabel: e.target.value }))}
                    />
                </div>

                {/* Important Note (Toast) */}
                <div key="yds-info-alert" className="bg-[var(--theme-ref-fill-info-weak)] border border-[var(--theme-ref-border-info-moderate)] rounded-[var(--radius-rounded-sm,8px)] p-4 flex items-center gap-2 shadow-[0_2px_4px_rgba(37,38,38,0.08)]">
                    <div className="shrink-0 text-[var(--theme-ref-text-info-moderate)]">
                        <Info size={16} />
                    </div>
                    <p key="yds-toast-message" className="text-sm font-semibold font-['Open_Sans'] text-[var(--theme-ref-text-info-moderate)]">
                        De vakken worden genummerd van linksboven naar rechtsonder. Vak 1 is de cel met de hoogste potentieel maar laagste prestatie.
                    </p>
                </div>

                {/* Cell Grid Configuration */}
                <div className="space-y-8">
                    <h3 className="text-sm font-bold text-[var(--theme-ref-text-secondary)] uppercase tracking-widest border-b border-[var(--theme-ref-border-moderate)] pb-4">Configureer Vakken</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                        {localConfig.gridCells.map((cell, idx) => (
                            <div key={`cell-config-${idx}`} className="space-y-4">
                                <TextField 
                                    label={`Vak ${idx + 1}`}
                                    placeholder={`Naam voor vak ${idx + 1}`}
                                    value={cell.name}
                                    onChange={(e) => updateCell(idx, 'name', e.target.value)}
                                />
                                <TextField 
                                    isTextArea
                                    placeholder="Toelichting voor dit vak (zichtbaar bij hover in diagram)..."
                                    value={cell.description}
                                    onChange={(e) => updateCell(idx, 'description', e.target.value)}
                                    charLimit={250}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
};