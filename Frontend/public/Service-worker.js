import chatIcon from "./chat-icon.svg"


self.addEventListener('push', event => {
  const options = {
    body: event.data.text(),
    icon: chatIcon,
  };
  event.waitUntil(
    self.registration.showNotification('REALTIMENOTIFICATION', options)
  );
});