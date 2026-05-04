var applicationId = window.VONAGE_APPLICATION_ID;
var sessionId = window.VONAGE_SESSION_ID;
var token = window.VONAGE_TOKEN;

if (!applicationId || !sessionId || !token) {
  alert(
    'Missing Vonage config. Copy js/env-config.example.js to js/env-config.js and fill in the three values.'
  );
  throw new Error('Missing Vonage config');
}

initializeSession();

// Handling all of our errors here by alerting them
function handleError(error) {
  if (error) {
    alert(error.message);
  }
}

function initializeSession() {
  const session = OT.initSession(applicationId, sessionId);

  // Subscribe to a newly created stream
  session.on('streamCreated', function (event) {
    session.subscribe(
      event.stream,
      'subscriber',
      {
        insertMode: 'append',
        width: '100%',
        height: '100%',
      },
      handleError
    );
  });

  // Create a publisher
  const publisher = OT.initPublisher(
    'publisher',
    {
      insertMode: 'append',
      width: '100%',
      height: '100%',
    },
    handleError
  );

  // Connect to the session
  session.connect(token, function (error) {
    // If the connection is successful, publish to the session
    if (error) {
      handleError(error);
    } else {
      session.publish(publisher, handleError);
    }
  });
}
