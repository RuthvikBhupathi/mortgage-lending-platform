export const getDemoRate = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        rate: 6.75,
        source: 'demo',
        timestamp: new Date()
      });
    }, 500);
  });
};