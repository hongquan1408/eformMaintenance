const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Template content
const template =
`/**
 * @todo Import \`Libraries\`
 */
import * as React from 'react';
import {} from 'react';
import {} from '@fluentui/react-components';
import {} from '@fluentui/react-icons';

/**
 * @todo Import \`Styles\` (css files, Griffel hooks style)
 */


/**
 * @todo Import \`Constants\`
 */

/**
 * @todo Import, define \`Interfaces\`
 */
type COMPONENT_NAMEProps = {

}

/**
 * @todo Import \`Services\`
 */

/**
 * @todo Import \`Stores\`
 */

/**
 * @todo Import \`Custom Hooks\`
 */

/**
 * @todo Import \`Components\`
 */

/**
 * @todo \`Main component\`
 */
const COMPONENT_NAME: React.FC<COMPONENT_NAMEProps> = (props) => {

  /*****************************************************************************
   * @todo Khai báo biến, hàm, khởi tạo các hooks như useState, useContext,... *
   ****************************************************************************/



  /*****************************************************************************
   *  @todo Xử lý các hooks như useEffect, useCallback, useMemo,...            *
   *****************************************************************************/



  /*****************************************************************************
   * @todo Template                                                            *
   *****************************************************************************/
  return (
    <></>
  );
};

/**
 * @todo \`Export\`
 * Chỉ export những function, interface, component cần thiết.
 * Luôn có export default.
 */
export { COMPONENT_NAME };
export default COMPONENT_NAME;
`;

// Function to create the component file
function createComponent(componentName, folderName) {
  const content = template.replace(/COMPONENT_NAME/g, componentName);
  const baseDir = path.join(__dirname, '..', 'src', 'components');
  const targetDir = folderName ? path.join(baseDir, folderName) : baseDir;
  const filePath = path.join(targetDir, `${componentName}.tsx`);

  // Check if the component file already exists
  if (fs.existsSync(filePath)) {
    console.error(`❌ Error: Component ${componentName} already exists at ${filePath}`);
  } else {
    fs.mkdir(targetDir, { recursive: true }, (err) => {
      if (err) {
        console.error('Error creating the directory:', err);
      } else {
        fs.writeFile(filePath, content, (err) => {
          if (err) {
            console.error('Error creating the component file:', err);
          } else {
            console.log(`✅ Component ${componentName} has been created successfully`);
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
rl.question('Enter the component names (separated by space): ', (componentNames) => {
  // Prompt for folder name
  rl.question('Enter the folder name (leave blank for default): ', (folderName) => {
    const components = componentNames.split(' ');
    components.forEach(componentName => {
      createComponent(componentName, folderName);
    });
    rl.close();
  });
});
