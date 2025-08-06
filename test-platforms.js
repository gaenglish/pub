// test-platforms.js
// A simple script to test loading the platforms article

const { loadArticle } = require('./src/lib/articleLoader');
const { navigation } = require('./src/lib/navigation');

async function testLoadPlatforms() {
  try {
    console.log('Testing loading the platforms article...');
    const article = await loadArticle('platforms');
    console.log('Success! Article loaded:', article.metadata.title);
    return true;
  } catch (error) {
    console.error('Error loading platforms article:', error.message);
    return false;
  }
}

testLoadPlatforms()
  .then(success => {
    if (success) {
      console.log('Test passed! The platforms article loaded successfully.');
    } else {
      console.log('Test failed! The platforms article could not be loaded.');
    }
  });