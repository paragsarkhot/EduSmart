import { useRef, useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Pencil, 
  Eraser, 
  Circle, 
  Square, 
  Minus, 
  Type, 
  Undo2, 
  Redo2, 
  RotateCcw, 
  Save,
  Palette,
  Plus,
  X,
  Divide,
  Equal,
  Pi,
  Infinity
} from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface DrawingPath {
  points: Point[];
  color: string;
  width: number;
  tool: string;
}

export default function MathWhiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState<'pen' | 'eraser' | 'line' | 'circle' | 'text'>('pen');
  const [currentColor, setCurrentColor] = useState('#6366f1');
  const [brushSize, setBrushSize] = useState(3);
  const [paths, setPaths] = useState<DrawingPath[]>([]);
  const [currentPath, setCurrentPath] = useState<Point[]>([]);
  const [history, setHistory] = useState<DrawingPath[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const colors = [
    '#6366f1', // Primary purple
    '#000000', // Black
    '#ef4444', // Red
    '#22c55e', // Green  
    '#3b82f6', // Blue
    '#f59e0b', // Orange
    '#8b5cf6', // Violet
  ];

  const mathSymbols = [
    { symbol: '+', label: 'Plus' },
    { symbol: '−', label: 'Minus' },
    { symbol: '×', label: 'Multiply' },
    { symbol: '÷', label: 'Divide' },
    { symbol: '=', label: 'Equals' },
    { symbol: '≠', label: 'Not Equal' },
    { symbol: '<', label: 'Less Than' },
    { symbol: '>', label: 'Greater Than' },
    { symbol: '≤', label: 'Less Equal' },
    { symbol: '≥', label: 'Greater Equal' },
    { symbol: '±', label: 'Plus Minus' },
    { symbol: '∞', label: 'Infinity' },
    { symbol: 'π', label: 'Pi' },
    { symbol: '√', label: 'Square Root' },
    { symbol: '²', label: 'Squared' },
    { symbol: '³', label: 'Cubed' },
  ];

  const problemTemplates = [
    'Solve for x: 2x + 5 = 13',
    'Find the area of a circle with radius 7',
    'Factor: x² + 5x + 6',
    'Solve: 3(x - 4) = 21',
    'Pythagorean theorem: a² + b² = c²',
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Configure context
    context.lineCap = 'round';
    context.lineJoin = 'round';
    
    // Clear and redraw all paths
    context.clearRect(0, 0, canvas.width, canvas.height);
    paths.forEach(path => {
      if (path.points.length < 2) return;
      
      context.strokeStyle = path.color;
      context.lineWidth = path.width;
      context.beginPath();
      context.moveTo(path.points[0].x, path.points[0].y);
      
      for (let i = 1; i < path.points.length; i++) {
        context.lineTo(path.points[i].x, path.points[i].y);
      }
      context.stroke();
    });
  }, [paths]);

  const getPointFromEvent = useCallback((event: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }, []);

  const startDrawing = useCallback((event: React.MouseEvent | React.TouchEvent) => {
    const point = getPointFromEvent(event);
    if (!point) return;

    setIsDrawing(true);
    setCurrentPath([point]);
  }, [getPointFromEvent]);

  const draw = useCallback((event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    
    const point = getPointFromEvent(event);
    if (!point) return;

    setCurrentPath(prev => [...prev, point]);

    // Draw current stroke immediately
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context || currentPath.length === 0) return;

    context.strokeStyle = currentTool === 'eraser' ? '#ffffff' : currentColor;
    context.lineWidth = currentTool === 'eraser' ? brushSize * 2 : brushSize;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    context.beginPath();
    context.moveTo(currentPath[currentPath.length - 1].x, currentPath[currentPath.length - 1].y);
    context.lineTo(point.x, point.y);
    context.stroke();
  }, [isDrawing, getPointFromEvent, currentPath, currentTool, currentColor, brushSize]);

  const stopDrawing = useCallback(() => {
    if (!isDrawing || currentPath.length === 0) return;

    const newPath: DrawingPath = {
      points: currentPath,
      color: currentTool === 'eraser' ? '#ffffff' : currentColor,
      width: currentTool === 'eraser' ? brushSize * 2 : brushSize,
      tool: currentTool,
    };

    const newPaths = [...paths, newPath];
    setPaths(newPaths);
    
    // Update history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newPaths);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    setIsDrawing(false);
    setCurrentPath([]);
  }, [isDrawing, currentPath, paths, currentTool, currentColor, brushSize, history, historyIndex]);

  const clearCanvas = useCallback(() => {
    setPaths([]);
    const newHistory = [...history, []];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setPaths(history[newIndex] || []);
    }
  }, [historyIndex, history]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setPaths(history[newIndex] || []);
    }
  }, [historyIndex, history]);

  const insertMathSymbol = useCallback((symbol: string) => {
    // For now, we'll add symbols as text overlay
    // In a more advanced version, this could be integrated with the canvas
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;

    context.font = '24px Arial';
    context.fillStyle = currentColor;
    context.fillText(symbol, 50, 50); // Default position
  }, [currentColor]);

  const insertTemplate = useCallback((template: string) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;

    context.font = '16px Arial';
    context.fillStyle = currentColor;
    const lines = template.split('\n');
    lines.forEach((line, index) => {
      context.fillText(line, 20, 40 + (index * 25));
    });
  }, [currentColor]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Toolbar */}
      <Card className="mx-2 lg:mx-4 mt-2 lg:mt-4 mb-2 flex-shrink-0">
        <CardHeader className="pb-2 lg:pb-3">
          <CardTitle className="text-base lg:text-lg flex items-center gap-2">
            Mathematics Whiteboard
            <Badge variant="secondary" className="text-xs">Interactive</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 lg:space-y-4">
          {/* Drawing Tools - Mobile Optimized */}
          <div className="space-y-2">
            <span className="text-sm font-medium">Tools:</span>
            <div className="flex flex-wrap items-center gap-1 lg:gap-2">
              <Button
                variant={currentTool === 'pen' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentTool('pen')}
                data-testid="tool-pen"
                className="h-9 min-w-9"
              >
                <Pencil className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Pen</span>
              </Button>
              <Button
                variant={currentTool === 'eraser' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentTool('eraser')}
                data-testid="tool-eraser"
                className="h-9 min-w-9"
              >
                <Eraser className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Eraser</span>
              </Button>
              <Button
                variant={currentTool === 'line' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentTool('line')}
                data-testid="tool-line"
                className="h-9 min-w-9"
              >
                <Minus className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Line</span>
              </Button>
              <Button
                variant={currentTool === 'circle' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentTool('circle')}
                data-testid="tool-circle"
                className="h-9 min-w-9"
              >
                <Circle className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Circle</span>
              </Button>
            </div>
          </div>

          {/* Actions - Mobile Optimized */}
          <div className="space-y-2">
            <span className="text-sm font-medium">Actions:</span>
            <div className="flex flex-wrap items-center gap-1 lg:gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={undo}
                disabled={historyIndex <= 0}
                data-testid="button-undo"
                className="h-9"
              >
                <Undo2 className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Undo</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={redo}
                disabled={historyIndex >= history.length - 1}
                data-testid="button-redo"
                className="h-9"
              >
                <Redo2 className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Redo</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={clearCanvas}
                data-testid="button-clear"
                className="h-9"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Clear</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-testid="button-save"
                className="h-9"
              >
                <Save className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Save</span>
              </Button>
            </div>
          </div>

          {/* Colors and Brush Size - Mobile Optimized */}
          <div className="space-y-2">
            <span className="text-sm font-medium">Colors & Size:</span>
            <div className="flex flex-wrap items-center gap-2">
              {colors.map(color => (
                <button
                  key={color}
                  className={`w-8 h-8 lg:w-9 lg:h-9 rounded-full border-2 ${
                    currentColor === color ? 'border-primary' : 'border-gray-200'
                  } hover:scale-110 transition-transform`}
                  style={{ backgroundColor: color }}
                  onClick={() => setCurrentColor(color)}
                  data-testid={`color-${color}`}
                />
              ))}
              
              <div className="flex items-center gap-2 ml-2 lg:ml-4">
                <span className="text-xs font-medium">Size:</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-16 lg:w-20"
                  data-testid="brush-size"
                />
                <span className="text-xs text-muted-foreground min-w-8">{brushSize}px</span>
              </div>
            </div>
          </div>

          {/* Math Symbols - Mobile Optimized */}
          <div className="space-y-2">
            <span className="text-sm font-medium">Math Symbols:</span>
            <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-16 gap-1">
              {mathSymbols.map(({ symbol, label }) => (
                <Button
                  key={symbol}
                  variant="outline"
                  size="sm"
                  onClick={() => insertMathSymbol(symbol)}
                  title={label}
                  className="h-8 w-8 lg:h-9 lg:w-9 p-0 text-lg hover-elevate"
                  data-testid={`symbol-${symbol}`}
                >
                  {symbol}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Drawing Area */}
      <div className="flex-1 mx-2 lg:mx-4 mb-4 gap-4 grid grid-cols-1 lg:grid-cols-4">
        {/* Canvas */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <Card className="h-full min-h-96 lg:min-h-[500px]">
            <CardContent className="p-0 h-full">
              <canvas
                ref={canvasRef}
                className="w-full h-full cursor-crosshair border-0 rounded-md touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={(e) => {
                  e.preventDefault();
                  startDrawing(e);
                }}
                onTouchMove={(e) => {
                  e.preventDefault();
                  draw(e);
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  stopDrawing();
                }}
                style={{ touchAction: 'none' }}
                data-testid="whiteboard-canvas"
              />
            </CardContent>
          </Card>
        </div>

        {/* Problem Templates Sidebar - Mobile Optimized */}
        <div className="space-y-4 order-1 lg:order-2">
          {/* Mobile: Horizontal scrolling templates */}
          <div className="lg:hidden">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Quick Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {problemTemplates.slice(0, 3).map((template, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="flex-shrink-0 text-xs h-auto p-2 whitespace-nowrap"
                      onClick={() => insertTemplate(template)}
                      data-testid={`template-${index}`}
                    >
                      Template {index + 1}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Desktop: Full sidebar */}
          <div className="hidden lg:block space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Problem Templates</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {problemTemplates.map((template, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-3 whitespace-normal hover-elevate"
                    onClick={() => insertTemplate(template)}
                    data-testid={`template-${index}`}
                  >
                    <span className="text-xs">{template}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs text-muted-foreground">
                <div>• Use the pen tool to write equations</div>
                <div>• Click math symbols to insert them</div>
                <div>• Use templates for common problems</div>
                <div>• Eraser tool for corrections</div>
                <div>• Undo/Redo to navigate changes</div>
                <div>• Adjust brush size for clarity</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}