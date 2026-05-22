import { WebView } from 'react-native-webview';

import React from 'react';

export default function App() {
    return <WebView source={{ uri: 'https://app.authenticlifecare.com.au/' }}
        // style={{ marginTop: 20 }}
    />;

    // return <WebView
    //     source={{ html: '<iframe width="100%" height="50%" src="http://localhost:3000/#/e/job" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>' }}
    //     style={{ marginTop: 20 }}
    // />
}