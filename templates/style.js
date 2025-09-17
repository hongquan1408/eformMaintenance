const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Template content
const template =
`import { makeStyles, tokens, shorthands } from '@fluentui/react-components';
const useStyles = makeStyles({

});

export default useStyles;`;

// Function to create the component file
function createStyle(styleName, folderName) {
  let _folderName;
  let _styleName;

  switch (folderName) {
    case 'c':
      _folderName = 'components';
      _styleName = `_component.${styleName}.ts`;
      break;
    case 'p':
      _folderName = 'pages';
      _styleName = `_page.${styleName}.ts`
      break;
    case 'l':
      _folderName = 'layouts';
      _styleName = `_layout.${styleName}.ts`
      break;
    default:
      _folderName = 'components';
      _styleName = `_component.${styleName}.ts`
  }


  const baseDir = path.join(__dirname, '..', 'src', 'styles');
  const targetDir = path.join(baseDir, _folderName);
  const fileName = _styleName.toLowerCase();
  const filePath = path.join(targetDir, fileName);

  // Check if the component file already exists
  if (fs.existsSync(filePath)) {
    console.error(`❌ Error: Style ${styleName} already exists at ${filePath}`);
  } else {
    fs.mkdir(targetDir, { recursive: true }, (err) => {
      if (err) {
        console.error('Error creating the directory:', err);
      } else {
        fs.writeFile(filePath, template, (err) => {
          if (err) {
            console.error('Error creating the style file:', err);
          } else {
            console.log(`✅ Style ${styleName} has been created successfully`);
            console.log(`🔗 File path: ${filePath}`);
          }
        });
      }
    });
  }
}

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Prompt for component names
rl.question('Enter the style names (separated by space): ', (styleNames) => {
  // Prompt for folder name
  rl.question('Enter the folder name (c for components, l for layouts, p for pages, leave blank for default): ', (folderName) => {
    const styles = styleNames.split(' ');

    styles.forEach(styleName => {
      createStyle(styleName, folderName);
    });
    rl.close();
  });
});
