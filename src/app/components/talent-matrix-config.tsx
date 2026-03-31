import React, { useState, useEffect } from 'react';
import svgPaths from "../../imports/svg-6vhj2x5s08";
import { PageHeader } from './page-header';
import { Plus, Minus, Check } from 'lucide-react';
import { InputField } from './input-field';
import { useLanguage } from '../contexts/language-context';

interface GridCell {
  name: string;
  description: string;
}

interface TalentMatrixConfigProps {
  onBack: () => void;
}

// Save configuration to localStorage
const saveConfig = (config: {
  rows: number;
  cols: number;
  xAxisLabel: string;
  yAxisLabel: string;
  colLabels: string[];
  rowLabels: string[];
  gridCells: GridCell[];
}) => {
  localStorage.setItem('talentMatrixConfig', JSON.stringify(config));
};

// Load configuration from localStorage
const loadConfig = () => {
  const saved = localStorage.getItem('talentMatrixConfig');
  if (saved) {
    return JSON.parse(saved);
  }
  return null;
};

export const TalentMatrixConfig: React.FC<TalentMatrixConfigProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [xAxisLabel, setXAxisLabel] = useState('Prestatie');
  const [yAxisLabel, setYAxisLabel] = useState('Potentie');
  const [colLabels, setColLabels] = useState(['Laag', 'Gemiddeld', 'Hoog']);
  const [rowLabels, setRowLabels] = useState(['Hoog', 'Gemiddeld', 'Laag']);
  const [gridCells, setGridCells] = useState<GridCell[]>([
    { name: 'Hoog potentieel, Lage performance', description: 'Talent in wording' },
    { name: 'Hoog potentieel, Gemiddelde performance', description: 'Rijzende ster' },
    { name: 'Hoog potentieel, Hoge performance', description: 'Top talent' },
    { name: 'Gemiddeld potentieel, Lage performance', description: 'Twijfelgeval' },
    { name: 'Gemiddeld potentieel, Gemiddelde performance', description: 'Kernmedewerker' },
    { name: 'Gemiddeld potentieel, Hoge performance', description: 'Ervaren kracht' },
    { name: 'Laag potentieel, Lage performance', description: 'Niet op de juiste plek' },
    { name: 'Laag potentieel, Gemiddelde performance', description: 'Stabiele factor' },
    { name: 'Laag potentieel, Hoge performance', description: 'Onmisbare specialist' },
  ]);
  const [activeTab, setActiveTab] = useState<'grid' | 'cells'>('grid');
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load saved configuration on mount
  useEffect(() => {
    const savedConfig = loadConfig();
    if (savedConfig) {
      setRows(savedConfig.rows);
      setCols(savedConfig.cols);
      setXAxisLabel(savedConfig.xAxisLabel);
      setYAxisLabel(savedConfig.yAxisLabel);
      setColLabels(savedConfig.colLabels);
      setRowLabels(savedConfig.rowLabels);
      setGridCells(savedConfig.gridCells);
    }
  }, []);

  // Save configuration
  const handleSave = () => {
    saveConfig({
      rows,
      cols,
      xAxisLabel,
      yAxisLabel,
      colLabels,
      rowLabels,
      gridCells
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const updateDimensions = (newRows: number, newCols: number) => {
    const totalCells = newRows * newCols;
    const currentCells = gridCells.slice();
    
    // Add or remove cells as needed
    while (currentCells.length < totalCells) {
      currentCells.push({ name: '', description: '' });
    }
    
    setGridCells(currentCells.slice(0, totalCells));
    setRows(newRows);
    setCols(newCols);
    
    // Update labels
    if (newCols !== colLabels.length) {
      const newColLabels = [...colLabels];
      while (newColLabels.length < newCols) {
        newColLabels.push('');
      }
      setColLabels(newColLabels.slice(0, newCols));
    }
    
    if (newRows !== rowLabels.length) {
      const newRowLabels = [...rowLabels];
      while (newRowLabels.length < newRows) {
        newRowLabels.push('');
      }
      setRowLabels(newRowLabels.slice(0, newRows));
    }
  };

  const updateColLabel = (index: number, value: string) => {
    const newLabels = [...colLabels];
    newLabels[index] = value;
    setColLabels(newLabels);
  };

  const updateRowLabel = (index: number, value: string) => {
    const newLabels = [...rowLabels];
    newLabels[index] = value;
    setRowLabels(newLabels);
  };

  const updateCellName = (index: number, value: string) => {
    const newCells = [...gridCells];
    newCells[index] = { ...newCells[index], name: value };
    setGridCells(newCells);
  };

  const updateCellDescription = (index: number, value: string) => {
    const newCells = [...gridCells];
    newCells[index] = { ...newCells[index], description: value };
    setGridCells(newCells);
  };

  return (
    <div className="min-h-screen bg-[var(--theme-ref-fill-default-muted)]" style={{ fontFamily: 'Open Sans, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-10 py-8">
        {/* Header */}
        <div className="flex flex-col gap-2 mb-8">
          <PageHeader 
            title={t('matrixConfig.title')}
            variant="primary"
            action={
              <button
                onClick={handleSave}
                className="flex items-center justify-center min-w-[128px] h-8 px-4 py-2 rounded-[8px] font-['Open_Sans'] text-[14px] transition-all bg-[var(--theme-ref-fill-primary-enabled)] text-[var(--theme-ref-text-inverse)] border border-[var(--theme-ref-fill-primary-enabled)] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]"
                style={{ fontWeight: 400 }}
              >
                {saveSuccess ? <Check size={16} className="text-[var(--theme-ref-text-inverse)]" /> : t('matrixConfig.save')}
              </button>
            }
          />
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Configuration Panel */}
          <div className="space-y-6">
            {/* Tabs */}
            <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg py-8 px-8" style={{ borderRadius: 'var(--radius-card)' }}>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('grid')}
                  className={`flex items-center justify-center min-w-[128px] h-8 px-4 py-2 rounded-[99px] font-['Open_Sans'] text-[14px] transition-all ${
                    activeTab === 'grid'
                      ? 'bg-[var(--theme-ref-fill-primary-enabled)] text-[var(--theme-ref-text-inverse)] border border-[var(--theme-ref-fill-primary-enabled)] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]'
                      : 'bg-[var(--theme-ref-fill-default-enabled)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-moderate)] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]'
                  }`}
                  style={{ fontWeight: 400 }}
                >
                  {t('matrixConfig.gridDimensions')}
                </button>
                <button
                  onClick={() => setActiveTab('cells')}
                  className={`flex items-center justify-center min-w-[128px] h-8 px-4 py-2 rounded-[99px] font-['Open_Sans'] text-[14px] transition-all ${
                    activeTab === 'cells'
                      ? 'bg-[var(--theme-ref-fill-primary-enabled)] text-[var(--theme-ref-text-inverse)] border border-[var(--theme-ref-fill-primary-enabled)] shadow-[0px_2px_4px_0px_rgba(49,98,69,0.16)]'
                      : 'bg-[var(--theme-ref-fill-default-enabled)] text-[var(--theme-ref-text-default)] border border-[var(--theme-ref-border-moderate)] shadow-[0px_2px_4px_0px_rgba(37,38,38,0.08)]'
                  }`}
                  style={{ fontWeight: 400 }}
                >
                  {t('matrixConfig.cellNames')}
                </button>
              </div>
            </div>

            {/* Tab Content - Grid Dimensies & Labels */}
            {activeTab === 'grid' && (
              <>
                <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg p-6" style={{ borderRadius: 'var(--radius-card)' }}>
                  <h2 className="text-[var(--theme-ref-text-default)] mb-6" style={{ fontSize: 'var(--text-xl)', fontWeight: 400 }}>
                    {t('matrixConfig.gridDimensions')}
                  </h2>

                  {/* Rows Configuration */}
                  <div className="mb-6">
                    <label className="block text-[var(--theme-ref-text-default)] mb-2" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                      {t('matrixConfig.numberOfRows')}
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => rows > 2 && updateDimensions(rows - 1, cols)}
                        disabled={rows <= 2}
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] hover:bg-[var(--theme-ref-fill-default-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        style={{ borderRadius: 'var(--radius-button)' }}
                      >
                        <Minus size={16} className="text-[var(--theme-ref-text-default)]" />
                      </button>
                      <span className="text-[var(--theme-ref-text-default)] min-w-[3rem] text-center" style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>
                        {rows}
                      </span>
                      <button
                        onClick={() => rows < 5 && updateDimensions(rows + 1, cols)}
                        disabled={rows >= 5}
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] hover:bg-[var(--theme-ref-fill-default-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        style={{ borderRadius: 'var(--radius-button)' }}
                      >
                        <Plus size={16} className="text-[var(--theme-ref-text-default)]" />
                      </button>
                    </div>
                  </div>

                  {/* Columns Configuration */}
                  <div className="mb-6">
                    <label className="block text-[var(--theme-ref-text-default)] mb-2" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                      {t('matrixConfig.numberOfColumns')}
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => cols > 2 && updateDimensions(rows, cols - 1)}
                        disabled={cols <= 2}
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] hover:bg-[var(--theme-ref-fill-default-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        style={{ borderRadius: 'var(--radius-button)' }}
                      >
                        <Minus size={16} className="text-[var(--theme-ref-text-default)]" />
                      </button>
                      <span className="text-[var(--theme-ref-text-default)] min-w-[3rem] text-center" style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>
                        {cols}
                      </span>
                      <button
                        onClick={() => cols < 5 && updateDimensions(rows, cols + 1)}
                        disabled={cols >= 5}
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] hover:bg-[var(--theme-ref-fill-default-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        style={{ borderRadius: 'var(--radius-button)' }}
                      >
                        <Plus size={16} className="text-[var(--theme-ref-text-default)]" />
                      </button>
                    </div>
                  </div>

                  {/* Axis Labels */}
                  <div className="space-y-4">
                    <InputField
                      label={t('matrixConfig.horizontalAxis')}
                      value={xAxisLabel}
                      onChange={(e) => setXAxisLabel(e.target.value)}
                      placeholder={t('matrixConfig.horizontalPlaceholder')}
                      fullWidth
                    />
                    <InputField
                      label={t('matrixConfig.verticalAxis')}
                      value={yAxisLabel}
                      onChange={(e) => setYAxisLabel(e.target.value)}
                      placeholder={t('matrixConfig.verticalPlaceholder')}
                      fullWidth
                    />
                  </div>
                </div>

                {/* Column Labels */}
                <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg p-6" style={{ borderRadius: 'var(--radius-card)' }}>
                  <h2 className="text-[var(--theme-ref-text-default)] mb-4" style={{ fontSize: 'var(--text-xl)', fontWeight: 400 }}>
                    {t('matrixConfig.columnLabels')} ({xAxisLabel})
                  </h2>
                  <div className="space-y-3">
                    {colLabels.map((label, index) => (
                      <InputField
                        key={index}
                        label={`${t('matrixConfig.column')} ${index + 1}`}
                        value={label}
                        onChange={(e) => updateColLabel(index, e.target.value)}
                        placeholder={t('matrixConfig.columnPlaceholder')}
                        fullWidth
                      />
                    ))}
                  </div>
                </div>

                {/* Row Labels */}
                <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg p-6" style={{ borderRadius: 'var(--radius-card)' }}>
                  <h2 className="text-[var(--theme-ref-text-default)] mb-4" style={{ fontSize: 'var(--text-xl)', fontWeight: 400 }}>
                    {t('matrixConfig.rowLabels')} ({yAxisLabel})
                  </h2>
                  <div className="space-y-3">
                    {rowLabels.map((label, index) => (
                      <InputField
                        key={index}
                        label={`${t('matrixConfig.row')} ${index + 1}`}
                        value={label}
                        onChange={(e) => updateRowLabel(index, e.target.value)}
                        placeholder={t('matrixConfig.rowPlaceholder')}
                        fullWidth
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Tab Content - Cell Names & Descriptions */}
            {activeTab === 'cells' && (
              <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg p-6" style={{ borderRadius: 'var(--radius-card)' }}>
                <h2 className="text-[var(--theme-ref-text-default)] mb-4" style={{ fontSize: 'var(--text-xl)', fontWeight: 400 }}>
                  {t('matrixConfig.cellNamesDescriptions')}
                </h2>
                <div className="space-y-4">
                  {gridCells.map((cell, index) => {
                    const rowIndex = Math.floor(index / cols);
                    const colIndex = index % cols;
                    return (
                      <div key={index} className="p-4 bg-[var(--theme-ref-fill-default-muted)] rounded-lg" style={{ borderRadius: 'var(--radius)' }}>
                        <div className="text-[var(--theme-ref-text-secondary)] mb-3" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                          {t('matrixConfig.cell')} ({yAxisLabel}: {rowLabels[rowIndex] || `${t('matrixConfig.row')} ${rowIndex + 1}`}, {xAxisLabel}: {colLabels[colIndex] || `${t('matrixConfig.column')} ${colIndex + 1}`})
                        </div>
                        <InputField
                          label={t('matrixConfig.cellName')}
                          value={cell.name}
                          onChange={(e) => updateCellName(index, e.target.value)}
                          onFocus={() => setActiveCell(index)}
                          onBlur={() => setActiveCell(null)}
                          placeholder={t('matrixConfig.cellNamePlaceholder')}
                          fullWidth
                        />
                        <div className="mt-3">
                          <InputField
                            label={t('matrixConfig.cellDescription')}
                            value={cell.description}
                            onChange={(e) => updateCellDescription(index, e.target.value)}
                            onFocus={() => setActiveCell(index)}
                            onBlur={() => setActiveCell(null)}
                            placeholder={t('matrixConfig.descriptionPlaceholder')}
                            fullWidth
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Live Preview Panel */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <div className="bg-[var(--theme-ref-fill-default-enabled)] border border-[var(--theme-ref-border-moderate)] rounded-lg p-6" style={{ borderRadius: 'var(--radius-card)' }}>
              <h2 className="text-[var(--theme-ref-text-default)] mb-6" style={{ fontSize: 'var(--text-xl)', fontWeight: 400 }}>{t('matrixConfig.preview')}</h2>

              <div className="w-full">
                <div className="flex gap-3">
                  {/* Y-Axis Label - Rotated */}
                  <div className="flex items-center justify-center" style={{ width: '1.5rem' }}>
                    <div 
                      className="whitespace-nowrap text-[var(--theme-ref-text-default)]" 
                      style={{ 
                        fontSize: 'var(--text-sm)', 
                        fontWeight: 700,
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)'
                      }}
                    >
                      {yAxisLabel}
                    </div>
                  </div>

                  {/* Y-Axis Row Labels */}
                  <div className="flex flex-col">
                    <div className="h-8 mb-2"></div>
                    {rowLabels.map((label, index) => (
                      <div 
                        key={index} 
                        className="flex items-center justify-end pr-2 text-[var(--theme-ref-text-default)]"
                        style={{ fontSize: 'var(--text-xs)', fontWeight: 600, height: cols > 3 ? '5rem' : '6rem' }}
                      >
                        <span className="max-w-[60px] text-right leading-tight">
                          {label || `${t('matrixConfig.row')} ${index + 1}`}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Grid */}
                  <div className="flex-1">
                    {/* Grid Cells */}
                    <div className="grid gap-2 mt-8" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
                      {gridCells.map((cell, index) => (
                        <div
                          key={index}
                          className={`border rounded p-2 hover:border-[var(--theme-ref-border-default-hover)] transition-all flex flex-col overflow-hidden ${
                            activeCell === index 
                              ? 'border-[var(--theme-ref-fill-primary-enabled)] bg-[var(--theme-ref-fill-primary-muted)] shadow-[0px_0px_0px_2px_var(--theme-ref-fill-primary-enabled)]' 
                              : 'border-[var(--theme-ref-border-moderate)] bg-[var(--theme-ref-fill-default-enabled)]'
                          }`}
                          style={{ 
                            borderRadius: 'var(--radius)',
                            height: cols > 3 ? '5rem' : '6rem'
                          }}
                        >
                          <div className="text-[var(--theme-ref-text-default)] mb-1 line-clamp-2" style={{ fontSize: 'var(--text-xs)', fontWeight: 600, lineHeight: 1.3 }}>
                            {cell.name || t('matrixConfig.noName')}
                          </div>
                          {cell.description && (
                            <div className="text-[var(--theme-ref-text-secondary)] line-clamp-2" style={{ fontSize: '10px', fontWeight: 400, lineHeight: 1.3 }}>
                              {cell.description}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* X-Axis Column Labels */}
                    <div className="flex mt-2 gap-2">
                      {colLabels.map((label, index) => (
                        <div 
                          key={index} 
                          className="flex-1 text-center text-[var(--theme-ref-text-default)]"
                          style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}
                        >
                          <div className="break-words leading-tight">
                            {label || `${t('matrixConfig.column')} ${index + 1}`}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* X-Axis Label */}
                    <div className="text-center mt-3 text-[var(--theme-ref-text-default)]" style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>
                      {xAxisLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};