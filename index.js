const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Read device tokens from a file, one token per line.
const tokensPath = path.join(__dirname, 'device-tokens.txt');
const deviceTokens = fs.readFileSync(tokensPath, 'utf8')
  .split('\n') // Split the string into an array of lines
  .map(token => token.trim()) // Trim whitespace from each line
  .filter(token => token); // Filter out any empty lines

// Read the notification content from a JSON file.
const notificationPayload = require('./notification.json');

// Load the service account key JSON file
const serviceAccount = require('./serviceAccountKey.json');

// Initialize the Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

console.log('Firebase Admin SDK initialized successfully.');

if (deviceTokens.length === 0) {
  console.error('No device tokens found in device-tokens.txt. Aborting.');
  process.exit(1); // Exit if the token list is empty
}

const message = {
  ...notificationPayload,
  tokens: deviceTokens // Use the 'tokens' key for multiple devices
};

console.log(`Attempting to send notification to ${deviceTokens.length} devices...`);

// Use sendMulticast() to send a message to a list of device tokens.
admin.messaging().sendEachForMulticast(message)
  .then((response) => {
    console.log('--- FCM Send Report ---');
    console.log(`${response.successCount} messages were sent successfully.`);

    if (response.failureCount > 0) {
      console.log(`${response.failureCount} messages failed to send.`);
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          // For each failed message, log the error and the token
          console.error(`  [!] Token: ${deviceTokens[idx]}`);
          console.error(`      Error: ${resp.error.message} (Code: ${resp.error.code})`);
        }
      });
    }
  })
  .catch((error) => {
    // This catch block handles errors that occur before the request is sent,
    // such as an authentication error with the Admin SDK.
    console.error('Error sending multicast message:', error);
  });
