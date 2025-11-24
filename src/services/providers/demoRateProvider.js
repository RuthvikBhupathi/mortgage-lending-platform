export const fetchDemoRate = async () => {
  console.log('Using demo mortgage rate');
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