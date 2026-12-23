import { Button } from '../components/common/Button';
import { useSEO } from '../hooks/useSEO';

export function NotFound() {
  useSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
  });

  return (
    <section className="wrap section admin">
      <h1>Page not found.</h1>
      <Button to="/">Back home</Button>
    </section>
  );
}
