export function registerNotificationObservers(events, notifier = console) {
  const unsubs = [
    events.on("item:borrowed", ({ item, borrowerId, dueDate }) => {
      notifier.log(`[NOTIFY] "${item.title}" borrowed by ${borrowerId}, due ${dueDate.toISOString().slice(0, 10)}`);
    }),
    events.on("item:returned", ({ item, fine }) => {
      notifier.log(`[NOTIFY] "${item.title}" returned. Fine: $${fine.toFixed(2)}`);
    }),
  ];

  return () => unsubs.forEach((fn) => fn());
}