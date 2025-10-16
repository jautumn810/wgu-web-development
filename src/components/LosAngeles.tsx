import React from 'react';

const LosAngeles: React.FC = () => {
  return (
    <main id="main-content">
      {/* City overview section */}
      <section>
        <h2>About Los Angeles</h2>
        <img 
          src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Los Angeles city skyline with Hollywood sign in the background" 
          className="float-right" 
          style={{width: '300px', height: '200px', objectFit: 'cover'}}
        />
        
        <p>
          Los Angeles, often referred to by its initials L.A., is the most populous city in California and the 
          second-most populous city in the United States, after New York City. With a population of approximately 
          3.8 million people, Los Angeles is the cultural, financial, and commercial center of Southern California.
        </p>
        
        <p>
          Los Angeles is known worldwide for its entertainment industry, particularly Hollywood, which has made it 
          the global center of film, television, and music production. The city is also famous for its diverse 
          population, Mediterranean climate, and sprawling metropolitan area.
        </p>
      </section>

      {/* City facts section */}
      <section className="clearfix">
        <h2>City Facts</h2>
        
        <div className="highlight">Key Information</div>
        
        <ul>
          <li><strong>Population:</strong> ~3.8 million</li>
          <li><strong>Year Incorporated:</strong> 1850</li>
          <li><strong>Region:</strong> Southern California</li>
          <li><strong>Classification:</strong> Urban</li>
          <li><strong>Average Income Level:</strong> Above average compared to state</li>
        </ul>
      </section>

      {/* History section */}
      <section>
        <h2>History</h2>
        <p>
          Los Angeles was founded in 1781 by Spanish governor Felipe de Neve as El Pueblo de Nuestra Señora la 
          Reina de los Ángeles (The Town of Our Lady the Queen of the Angels). The city remained a small settlement 
          until the late 19th century when the arrival of railroads and the discovery of oil transformed it into a major city.
        </p>
        
        <p>
          The early 20th century saw the rise of the film industry, which established Los Angeles as the entertainment 
          capital of the world. The city's population boomed throughout the 20th century, making it one of the most 
          diverse and dynamic cities in the United States.
        </p>
      </section>

      {/* Attractions section */}
      <section>
        <h2>Major Attractions</h2>
        <ul>
          <li>Hollywood Walk of Fame</li>
          <li>Universal Studios Hollywood</li>
          <li>Griffith Observatory</li>
          <li>Santa Monica Pier</li>
          <li>Venice Beach</li>
          <li>Getty Center</li>
          <li>Los Angeles County Museum of Art (LACMA)</li>
          <li>Disneyland (nearby in Anaheim)</li>
        </ul>
      </section>

      {/* Economy section */}
      <section>
        <h2>Economy</h2>
        <p>
          Los Angeles has one of the largest and most diverse economies in the world. The entertainment industry, 
          including film, television, and music production, remains a major economic driver. The city is also a 
          significant center for international trade, with the Port of Los Angeles being one of the busiest ports in the world.
        </p>
        
        <p>
          Other major industries include aerospace, technology, fashion, tourism, and professional services. Los Angeles 
          is home to numerous Fortune 500 companies and serves as the headquarters for many major corporations in the 
          entertainment and media industries.
        </p>
      </section>

      {/* Culture section */}
      <section>
        <h2>Culture & Diversity</h2>
        <img 
          src="https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Hollywood Walk of Fame" 
          style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0'}}
        />
        <p>
          Los Angeles is one of the most culturally diverse cities in the world, with residents from over 140 countries 
          speaking 224 different languages. This diversity is reflected in the city's neighborhoods, cuisine, festivals, 
          and cultural institutions.
        </p>
        
        <p>
          The city is home to numerous museums, theaters, and cultural centers, making it a vibrant hub for arts and culture. 
          From the historic Olvera Street to the modern art galleries of Culver City, Los Angeles offers a rich cultural 
          experience for residents and visitors alike.
        </p>
      </section>
    </main>
  );
};

export default LosAngeles;
