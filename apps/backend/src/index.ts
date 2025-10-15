export function startBackend() {
  console.log('Backend started');
}

if (require.main === module) {
  startBackend();
}
