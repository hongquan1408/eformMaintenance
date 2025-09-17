const fs = require('fs');
const path = require('path');
const readline = require('readline');
const utilities = require('./utilities');

// Template content
const template =
`class SERVICE_NAME_CLASSServices {
  
}

const SERVICE_NAMEServices = new SERVICE_NAME_CLASSServices();
export default SERVICE_NAMEServices`;

// Function to create the component file
function createService(serviceName, folderName) {
  let content = template.replace(/SERVICE_NAME_CLASS/g, utilities.capitalizeFirstChar(serviceName));
  content = content.replace(/SERVICE_NAME/g, serviceName);

  const baseDir = path.join(__dirname, '..', 'src', 'services');
  const targetDir = folderName ? path.join(baseDir, folderName) : baseDir;
  const fileName = serviceName.toLowerCase();
  const filePath = path.join(targetDir, `${fileName}.services.ts`);

  // Check if the component file already exists
  if (fs.existsSync(filePath)) {
    console.error(`❌ Error: Service ${serviceName} already exists at ${filePath}`);
  } else {
    fs.mkdir(targetDir, { recursive: true }, (err) => {
      if (err) {
        console.error('Error creating the directory:', err);
      } else {
        fs.writeFile(filePath, content, (err) => {
          if (err) {
            console.error('Error creating the service file:', err);
          } else {
            console.log(`✅ Service ${serviceName} has been created successfully`);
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
rl.question('Enter the service names (separated by space): ', (serviceNames) => {
  // Prompt for folder name
  rl.question('Enter the folder name (leave blank for default): ', (folderName) => {
    const services = serviceNames.split(' ');
    services.forEach(serviceName => {
      createService(serviceName, folderName);
    });
    rl.close();
  });
});
