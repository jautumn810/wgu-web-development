import React from 'react';

const Home: React.FC = () => {
  return (
    <main id="main-content">
      {/* Introduction to California */}
      <section>
        <h2>About California</h2>
        <img 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Beautiful California landscape with mountains and coastline" 
          className="float-left" 
          style={{width: '300px', height: '200px', objectFit: 'cover'}}
        />
        
        <p>
          California, officially the State of California, is a state in the Western United States. 
          It is the most populous U.S. state and the third-largest by area. California is known for 
          its diverse geography, ranging from the Pacific Coast in the west to the Sierra Nevada 
          mountains in the east, and from the redwood forests in the north to the Mojave Desert in the south.
        </p>
        
        <p>
          The state has a rich history, having been part of the Spanish Empire and later Mexico before 
          becoming part of the United States in 1850. Today, California is a global center of technology, 
          entertainment, and innovation.
        </p>
      </section>

      {/* Brief history section */}
      <section className="clearfix">
        <h2>Brief History</h2>
        <p>
          California's history spans thousands of years, beginning with Native American tribes who lived 
          in the region for millennia. The first European explorers arrived in the 16th century, and Spanish 
          missions were established throughout the 18th century. After Mexican independence in 1821, California 
          became part of Mexico until the Mexican-American War, when it was ceded to the United States in 1848.
        </p>
      </section>

      {/* Population and geography section */}
      <section>
        <h2>Population & Geography</h2>
        <p>
          With over 39 million residents, California is the most populous state in the United States. 
          The state covers approximately 163,696 square miles, making it the third-largest state by area. 
          California's diverse geography includes:
        </p>
        
        {/* Ordered list (3+ items) */}
        <ol>
          <li>840 miles of Pacific coastline</li>
          <li>The Sierra Nevada mountain range</li>
          <li>Central Valley agricultural region</li>
          <li>Mojave and Colorado deserts</li>
          <li>Redwood and sequoia forests</li>
        </ol>
      </section>

      {/* Major attractions section */}
      <section>
        <h2>Major Attractions</h2>
        <p>California offers countless attractions for visitors:</p>
        
        {/* Unordered list (3+ items) */}
        <ul>
          <li>Golden Gate Bridge in San Francisco</li>
          <li>Hollywood and Universal Studios in Los Angeles</li>
          <li>Yosemite National Park</li>
          <li>Disneyland in Anaheim</li>
          <li>Napa Valley wine country</li>
          <li>Big Sur coastline</li>
        </ul>
      </section>

      {/* City comparison table */}
      <section>
        <h2>California Cities Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>City</th>
              <th>Population</th>
              <th>Region</th>
              <th>Average Income</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sacramento</td>
              <td>~525,000</td>
              <td>Northern California</td>
              <td>Below Average</td>
            </tr>
            <tr>
              <td>Los Angeles</td>
              <td>~3.8 million</td>
              <td>Southern California</td>
              <td>Above Average</td>
            </tr>
            <tr>
              <td>San Diego</td>
              <td>~1.4 million</td>
              <td>Southern California</td>
              <td>Average</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* External link section */}
      <section>
        <h2>Learn More</h2>
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
          alt="California Redwood Forest" 
          style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0'}}
        />
        <p>
          For more information about California, visit the{' '}
          <a href="https://www.ca.gov/" target="_blank" rel="noopener noreferrer">
            official California government website
          </a>.
        </p>
      </section>
    </main>
  );
};

export default Home;
