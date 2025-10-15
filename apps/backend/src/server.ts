import 'dotenv/config';
import { createServer } from './app';

const PORT = Number(process.env.PORT || 4000);

const app = createServer();

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${PORT}`);
});
