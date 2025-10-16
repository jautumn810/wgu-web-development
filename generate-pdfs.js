const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDFs() {
    console.log('🚀 Starting PDF generation for California website layouts...');
    
    // Check if Puppeteer is installed
    try {
        const browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const page = await browser.newPage();
        
        // Set viewport for consistent rendering
        await page.setViewport({ width: 1200, height: 800 });
        
        // Generate PDF for Layout #1 - Home Page
        console.log('📄 Generating Layout #1 - Home Page PDF...');
        const layout1Path = path.join(__dirname, 'layout_1_home_page.html');
        const layout1Url = `file://${layout1Path}`;
        
        await page.goto(layout1Url, { waitUntil: 'networkidle0' });
        
        await page.pdf({
            path: 'Layout_1_Home_Page.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            }
        });
        
        console.log('✅ Layout #1 PDF generated successfully!');
        
        // Generate PDF for Layout #2 - Interior Page
        console.log('📄 Generating Layout #2 - Interior Page PDF...');
        const layout2Path = path.join(__dirname, 'layout_2_interior_page.html');
        const layout2Url = `file://${layout2Path}`;
        
        await page.goto(layout2Url, { waitUntil: 'networkidle0' });
        
        await page.pdf({
            path: 'Layout_2_Interior_Page.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            }
        });
        
        console.log('✅ Layout #2 PDF generated successfully!');
        
        await browser.close();
        
        console.log('🎉 All PDFs generated successfully!');
        console.log('📁 Files created:');
        console.log('   - Layout_1_Home_Page.pdf');
        console.log('   - Layout_2_Interior_Page.pdf');
        
    } catch (error) {
        if (error.message.includes('Cannot find module')) {
            console.log('❌ Puppeteer is not installed. Please run:');
            console.log('   npm install puppeteer');
            console.log('');
            console.log('📋 Alternative method: Use the generate_pdfs.html file in your browser');
            console.log('   1. Open generate_pdfs.html in your browser');
            console.log('   2. Click the layout links');
            console.log('   3. Use Ctrl+P to print and save as PDF');
        } else {
            console.error('❌ Error generating PDFs:', error.message);
        }
    }
}

// Run the PDF generation
generatePDFs();
