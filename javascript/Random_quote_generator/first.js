const quotes=["Be the change that you wish to see in the world. — Mahatma Gandhi",
"I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel. — Maya Angelou",
"No one can make you feel inferior without your consent. — Eleanor Roosevelt",
"Whether you think you can or you think you'can't, you're right. — Henry Ford",
"The unexamined life is not worth living.— Socrates",
"Life is what happens when you're busy making other plans. — John Lennon",
"The best time to plant a tree was 20 years ago. The second best time is now. — Chinese Proverb",
"An eye for an eye only ends up making the whole world blind. — Mahatma Gandhi",
"Whoever is happy will make others happy too.— Anne Frank",
"Life is either a daring adventure or nothing at all.— Helen Keller "];

const button=document.querySelector('button');
const quote=document.querySelector('h1');
button.addEventListener('click',()=>{
    const index=Math.floor(Math.random()*10);
  
    quote.textContent=quotes[index];
})