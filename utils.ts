import { DataNode, CsvRow } from './types';

export const parseCsv = (csvText: string): CsvRow[] => {
  const rows: CsvRow[] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        currentRow.push(currentField.trim());
        currentField = '';
      } else if (char === '\n' || char === '\r') {
        if (currentField || currentRow.length > 0) {
          currentRow.push(currentField.trim());
          if (currentRow.length >= 5) {
            rows.push({
              grand: currentRow[0],
              middle: currentRow[1],
              small: currentRow[2],
              description: currentRow[3],
              prompt: currentRow[4],
              image: currentRow[5] || ''
            });
          }
          currentRow = [];
          currentField = '';
        }
      } else {
        currentField += char;
      }
    }
  }
  // Handle the last row if the file doesn't end with a newline
  if (currentField || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.length >= 5) {
      rows.push({
        grand: currentRow[0],
        middle: currentRow[1],
        small: currentRow[2],
        description: currentRow[3],
        prompt: currentRow[4],
        image: currentRow[5] || ''
      });
    }
  }
  
  if (rows.length > 0 && rows[0].grand === '대분류') {
    rows.shift();
  }

  return rows;
};

export const buildTree = (rows: CsvRow[]): DataNode[] => {
  const root: DataNode[] = [];

  rows.forEach((row, index) => {
    const path = [row.grand, row.middle, row.small].filter(Boolean);
    let currentLevel = root;
    
    path.forEach((part, levelIndex) => {
      const cleanName = part.replace(/\*\*/g, '').trim();
      let node = currentLevel.find(n => n.name === cleanName);
      
      if (!node) {
        node = {
          id: `node-${index}-${levelIndex}-${cleanName}`,
          name: cleanName,
          children: [],
          multiContent: [],
        };
        currentLevel.push(node);
      }
      
      // If this is the leaf of this path, attach prompt and description
      if (levelIndex === path.length - 1) {
        // Always update the main prompt/description to the latest (or first) for fallback
        if (!node.prompt) node.prompt = row.prompt;
        if (!node.description) node.description = row.description;
        if (!node.image) node.image = row.image;
        
        // Add to multiContent
        const titleLine = row.description ? row.description.split('\n')[0] : cleanName;
        // Clean title if it looks like "1. Title"
        const title = titleLine.replace(/^[\d-]+\.\s*/, '').replace(/\(.*\)$/, '').trim() || cleanName;

        if (node.multiContent) {
            node.multiContent.push({
                title: titleLine, // Keep original title line for display context
                description: row.description,
                prompt: row.prompt,
                image: row.image
            });
        }

        const lowerPrompt = row.prompt ? row.prompt.toLowerCase().trim() : '';
        node.isUrl = lowerPrompt.startsWith('http') || 
                     lowerPrompt.startsWith('www') || 
                     lowerPrompt.includes('.com') || 
                     lowerPrompt.includes('.kr') ||
                     lowerPrompt.includes('.ai') ||
                     lowerPrompt.includes('.io') ||
                     lowerPrompt.includes('.net') ||
                     lowerPrompt.includes('.org') ||
                     lowerPrompt.includes('.google');
      }
      
      currentLevel = node.children;
    });
  });

  return root;
};