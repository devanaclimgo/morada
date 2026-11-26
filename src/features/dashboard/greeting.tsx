import { useEffect, useState } from 'react';

export default function useGreeting() {
  const [greeting, setGreeting] = useState('Olá');
  useEffect(() => {
    const h = new Date().getHours();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGreeting(h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite');
  }, []);
  return greeting;
}
