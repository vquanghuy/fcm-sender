# FCM Multicast Sender

A simple Node.js tool to send Firebase Cloud Messages (FCM) to multiple device tokens simultaneously, reading all configuration from external files.

The `serviceAccountKey.json` file contains sensitive credentials that grant administrative access to your Firebase project. Never commit this file to a public version control repository

## Configuration Files

You will need to create and populate two configuration files in the root of your `fcm-multicast-sender` directory:

### `notification.json`

This file defines the content of the notification message, including the visible part (`notification`) and any custom data (`data`).

### `device-tokens.txt`

This file should contain one Firebase device registration token per line. The script will read all tokens from this file and attempt to send a multicast message to them.

## Usage

Once your `notification.json` and `device-tokens.txt` files are correctly configured, and you have completed the basic project setup (installing Node.js, Yarn, Firebase Admin SDK, and placing your `serviceAccountKey.json`), you can send notifications by simply running:

```
yarn start
```

The script will read the notification details from `notification.json` and the target tokens from `device-tokens.txt`, then send the multicast message. A report on successful and failed sends will be printed to your console.

If `device-tokens.txt` is empty, the script will abort with an error message.
