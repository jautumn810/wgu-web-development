import React from 'react';

const SanDiego: React.FC = () => {
  return (
    <main id="main-content">
      {/* City overview section */}
      <section>
        <h2>About San Diego</h2>
        <img 
          src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="San Diego city skyline with harbor and Coronado Bridge" 
          className="float-left" 
          style={{width: '300px', height: '200px', objectFit: 'cover'}}
        />
        
        <p>
          San Diego is a major city in California, United States, located on the coast of the Pacific Ocean in 
          Southern California, approximately 120 miles south of Los Angeles and immediately adjacent to the border 
          with Mexico. With a population of approximately 1.4 million people, San Diego is the eighth-most populous 
          city in the United States and the second-most populous in California.
        </p>
        
        <p>
          Known as "America's Finest City," San Diego is famous for its idyllic climate, beautiful beaches, and 
          world-class attractions. The city is home to a major naval base, numerous research institutions, and a 
          thriving biotechnology industry.
        </p>
      </section>

      {/* City facts section */}
      <section className="clearfix">
        <h2>City Facts</h2>
        
        <div className="highlight">Key Information</div>
        
        <ul>
          <li><strong>Population:</strong> ~1.4 million</li>
          <li><strong>Year Incorporated:</strong> 1850</li>
          <li><strong>Region:</strong> Southern California</li>
          <li><strong>Classification:</strong> Urban</li>
          <li><strong>Average Income Level:</strong> Average compared to state</li>
        </ul>
      </section>

      {/* History section */}
      <section>
        <h2>History</h2>
        <p>
          San Diego was first settled by the Kumeyaay people over 10,000 years ago. The first European to visit 
          the region was Portuguese explorer Juan Rodríguez Cabrillo in 1542. The area was claimed by Spain in 1769 
          when Gaspar de Portolà established a presidio and mission, making San Diego the first European settlement in California.
        </p>
        
        <p>
          After Mexican independence in 1821, San Diego became part of Mexico until the Mexican-American War. The city 
          was incorporated in 1850, the same year California became a state. San Diego's growth accelerated in the late 
          19th and early 20th centuries with the arrival of the railroad and the establishment of military installations.
        </p>
      </section>

      {/* Attractions section */}
      <section>
        <h2>Major Attractions</h2>
        <ul>
          <li>San Diego Zoo</li>
          <li>Balboa Park</li>
          <li>SeaWorld San Diego</li>
          <li>USS Midway Museum</li>
          <li>Coronado Island</li>
          <li>La Jolla Cove</li>
          <li>Gaslamp Quarter</li>
          <li>Torrey Pines State Natural Reserve</li>
        </ul>
      </section>

      {/* Economy section */}
      <section>
        <h2>Economy</h2>
        <p>
          San Diego's economy is diverse and includes significant contributions from military and defense, tourism, 
          international trade, research and manufacturing, and agriculture. The city is home to one of the largest 
          concentrations of military personnel in the world, with major naval and marine installations.
        </p>
        
        <p>
          The biotechnology and life sciences industry is particularly strong in San Diego, with over 1,200 companies 
          in the region. The city is also a major center for telecommunications, software development, and clean technology. 
          Tourism remains a vital part of the economy, with millions of visitors drawn to the city's beaches, attractions, 
          and perfect weather.
        </p>
      </section>

      {/* Climate section */}
      <section>
        <h2>Climate & Geography</h2>
        <img 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="San Diego beaches and coastline" 
          style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0'}}
        />
        <p>
          San Diego enjoys a Mediterranean climate with mild, wet winters and warm, dry summers. The city's location 
          on the Pacific Ocean moderates temperatures year-round, making it one of the most pleasant climates in the United States.
        </p>
        
        <p>
          The city's geography is characterized by canyons, mesas, and hills that separate different neighborhoods. 
          The San Diego Bay provides a natural harbor, while the surrounding mountains and desert create a diverse 
          landscape within a short drive of the city center.
        </p>
      </section>
    </main>
  );
};

export default SanDiego;
