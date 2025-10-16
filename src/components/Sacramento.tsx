import React from 'react';

const Sacramento: React.FC = () => {
  return (
    <main id="main-content">
      {/* City overview section */}
      <section>
        <h2>About Sacramento</h2>
        <img 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Sacramento city skyline with the California State Capitol building" 
          className="float-left" 
          style={{width: '300px', height: '200px', objectFit: 'cover'}}
        />
        
        <p>
          Sacramento is the capital city of the U.S. state of California and the seat of Sacramento County. 
          Located at the confluence of the Sacramento River and the American River in Northern California's 
          Sacramento Valley, Sacramento's 2020 population of 524,943 makes it the sixth-largest city in 
          California and the ninth-largest capital in the United States.
        </p>
        
        <p>
          Sacramento is known for its rich history, beautiful tree-lined streets, and as the political center 
          of California. The city is home to the California State Capitol, where the state legislature meets, 
          and numerous government agencies.
        </p>
      </section>

      {/* City facts section */}
      <section className="clearfix">
        <h2>City Facts</h2>
        
        <div className="highlight">Key Information</div>
        
        <ul>
          <li><strong>Population:</strong> ~525,000</li>
          <li><strong>Year Incorporated:</strong> 1850</li>
          <li><strong>Region:</strong> Northern California</li>
          <li><strong>Classification:</strong> Urban</li>
          <li><strong>Average Income Level:</strong> Below average compared to state</li>
        </ul>
      </section>

      {/* History section */}
      <section>
        <h2>History</h2>
        <p>
          Sacramento was founded in 1849 during the California Gold Rush by John Sutter Jr., son of John Sutter Sr., 
          who established Sutter's Fort in 1839. The city quickly grew as a supply center for gold miners and became 
          the state capital in 1854.
        </p>
        
        <p>
          The city's strategic location at the confluence of two major rivers made it an important transportation hub 
          during the Gold Rush era. Today, Sacramento remains a vital center for government, agriculture, and technology 
          in Northern California.
        </p>
      </section>

      {/* Attractions section */}
      <section>
        <h2>Major Attractions</h2>
        <ul>
          <li>California State Capitol Museum</li>
          <li>Old Sacramento Historic District</li>
          <li>Crocker Art Museum</li>
          <li>Sacramento Zoo</li>
          <li>American River Parkway</li>
          <li>Sutter's Fort State Historic Park</li>
        </ul>
      </section>

      {/* Economy section */}
      <section>
        <h2>Economy</h2>
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
          alt="Sacramento River and American River confluence" 
          style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', margin: '20px 0'}}
        />
        <p>
          Sacramento's economy is primarily driven by government services, healthcare, education, and agriculture. 
          As the state capital, it hosts numerous state agencies and is a major center for public sector employment. 
          The city also benefits from its proximity to the fertile Central Valley, making it an important agricultural 
          processing and distribution center.
        </p>
        
        <p>
          In recent years, Sacramento has seen growth in technology and healthcare sectors, with companies like Intel, 
          Apple, and Kaiser Permanente having significant operations in the region.
        </p>
      </section>
    </main>
  );
};

export default Sacramento;
