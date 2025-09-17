const fs = require('fs');
const path = require('path');
const readline = require('readline');

// Template content
const template =
`import * as React from 'react';
import {} from 'react';
import {} from '@fluentui/react-components';
import {} from '@fluentui/react-icons';

type LIBRARY_NAMEProps = {

}

const LIBRARY_NAME: React.FC<LIBRARY_NAMEProps> = (props) => {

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

export type {
  LIBRARY_NAMEProps
}
export { LIBRARY_NAME };
export default LIBRARY_NAME;
`;

// Function to create the lib file
function createLibrary(libraryName, folderName) {
  const content = template.replace(/LIBRARY_NAME/g, libraryName);
  const baseDir = path.join(__dirname, '..', 'src', 'components');
  const targetDir = folderName ? path.join(baseDir, folderName) : baseDir;
  const filePath = path.join(targetDir, `${libraryName}.tsx`);

  // Check if the component file already exists
  if (fs.existsSync(filePath)) {
    console.error(`❌ Error: Library ${libraryName} already exists at ${filePath}`);
  } else {
    fs.mkdir(targetDir, { recursive: true }, (err) => {
      if (err) {
        console.error('Error creating the directory:', err);
      } else {
        fs.writeFile(filePath, content, (err) => {
          if (err) {
            console.error('Error creating the library file:', err);
          } else {
            console.log(`✅ Library ${libraryName} has been created successfully`);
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
rl.question('Enter the library names (separated by space): ', (libraryNames) => {
  // Prompt for folder name
  rl.question('Enter the folder name (leave blank for default): ', (folderName) => {
    const libraries = libraryNames.split(' ');
    libraries.forEach(libraryName => {
      createLibrary(libraryName, folderName);
    });
    rl.close();
  });
});
