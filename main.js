let secretMessage = ['Learning', 'is', 
  'not', 'about', 'what', 'you', 'get', 
  'easily', 'the', 'first', 'time,', 'it', 
  'is', 'about', 'what', 'you', 'can', 
  'figure', 'out.', '-2015,', 'Chris', 
  'Pine,', 'Learn', 'JavaScript'];

  secretMessage.pop();
  secretMessage.length
  secretMessage.splice(23, 2, 'to', 'program')
  secretMessage.splice(7, 1,'right')
  secretMessage.shift()
  secretMessage.splice([0],[0],'programming')
  secretMessage.splice(6, 6, 'know')

// console.log(secretMessage)
  console.log((secretMessage).join(secretMessage))
