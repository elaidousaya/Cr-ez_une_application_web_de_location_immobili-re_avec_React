// import Banner from '../components/Banner';
// import Card from '../components/Card';

// function Home({ logements }) {
//   return (
//     <div className="main-container">
//       <Banner />
//       <section className="cards-grid">
//         {logements.map((logement) => (
//           <Card key={logement.id} logement={logement} />
//         ))}
//       </section>
//     </div>
//   );
// }

// export default Home;


import { useEffect, useState } from 'react';
import Banner from '../components/Banner';
import Card from '../components/Card';

function Home() {
  const [logements, setLogements] = useState([]);

  useEffect(() => {
    fetch('/data/logements.json')
      .then(res => res.json())
      .then(setLogements);
  }, []);

  return (
    <div className="main-container">
      <Banner />
      <section className="cards-grid">
        {logements.map((logement) => (
          <Card 
            key={logement.id} 
            logement={logement} 
          />
        ))}
      </section>
    </div>
  );
}

export default Home;
