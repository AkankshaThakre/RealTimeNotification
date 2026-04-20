import Notification from "./routes/Notification"

function App() {

  const subscribeUser = async () => {
    const registration = await navigator.serviceWorker.ready;
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: 'BKpdG7Y91liYtgL6OgKEVah59elTuWEaQnlG1fBwhZfHBqI1fONKAR_Lv4YLyUfEJbrnYwUbUhR8g2-V9E4_t9c'
      });
      // Send this 'subscription' object to your backend to save it
      await fetch('/api/save-subscription', {
        method: 'POST',
        body: JSON.stringify(subscription),
        headers: { 'Content-Type': 'application/json' }
      });
    }
  };

  return (
    <>
   <Notification/>
    </>
  )
}

export default App
