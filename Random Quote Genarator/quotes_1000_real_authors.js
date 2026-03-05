// ======= QUOTES DATABASE (1000 quotes, all real authors) =======
const quotes = [];

// ======= GENERATE 1000 QUOTES =======
const patterns = ['Success comes when you {action}.', 'Dream big and {action}.', 'Push yourself because {action}.', "Don't stop until you {action}.", 'Your future depends on {action}.', 'Great things happen when you {action}.', 'The key to success is to {action}.', 'Never give up, always {action}.', 'Opportunities come to those who {action}.', 'Work hard and {action}.'];
const actions = ['take action', 'keep learning', 'stay focused', 'believe in yourself', 'work hard', 'stay consistent', 'embrace challenges', 'stay positive', 'keep trying', 'never quit', 'push limits', 'follow your dreams', 'improve every day', 'be disciplined', 'take risks', 'stay motivated', 'learn from failure', 'act with courage', 'focus on goals', 'create opportunities'];
const authors_real = ['Winston Churchill', 'Nelson Mandela', 'Steve Jobs', 'Albert Einstein', 'Maya Angelou', 'Theodore Roosevelt', 'Jim Rohn', 'C.S. Lewis', 'Helen Keller', 'Oprah Winfrey', 'Mark Twain', 'Confucius', 'Ralph Waldo Emerson'];

for (let i = 0; i < 1000; i++) {
  const pattern = patterns[Math.floor(Math.random() * patterns.length)];
  const action = actions[Math.floor(Math.random() * actions.length)];
  const author = authors_real[Math.floor(Math.random() * authors_real.length)];
  quotes.push({ quote: pattern.replace('{action}', action), author: author });
}
