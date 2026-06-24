const myProjects = [{
    title: "Personal fotpolio",
    discription: "A personal portfolio website to showcase my skills and projects.",
    link: 'suhayap.netlify.app',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    linkName: "visit"
}, {
    title: "Guessing Game",
    discription: "This is a guessing game that I've created . It firstly create random number between 1 to 20 and then the user guess it if he guess it right the screen turns to green for some second and then game restart with score saved and the high score is maintained.",
    link: 'suhaya-guessing-game.netlify.app',
    linkName: "PLAY",
    technologies: ['HTML', 'CSS', 'JavaScript']
}, {
    title: "Pig game dice roll game",
    discription: "This is a pig game roll dicer were users can play game to gather.",
    link: 'suhaya-dice-roll.netlify.app',
    howItWorks: "This is how it works: Each player takes turns rolling a die as many times as they wish, adding the rolled number to their turn total. However, if a player rolls a 1, their turn ends, and they lose all points accumulated during that turn. Players can choose to 'hold' at any time, adding their turn total to their overall score. The first player to reach 100 points wins the game . click on dice roll botton the game guess a randon number 1 to 6 and display the dice according to guessed number if its 1 then the counter partner will dice , player can save his score and the counter partner dice if the saved score of one of the players reached a certain score then he won the background of his part will change and display won message and the game must be restarted"
    ,
    linkName: "PLAY",
    technologies: ['HTML', 'CSS', 'JavaScript']
}
    ,
{
    title: "Our class student finder",
    discription: "This is a website that I've created to give us (class members) a chance to easily access public information about our selve",
    link: '',
    linkName: "visit",
    technologies: ['HTML', 'CSS', 'JavaScript'],
    howItWorks: `You will type the number of desired friend either complete or the last four digit and hit Find friend button if your input match any of our class mate it will then display the available information about him if its not value it will then display the error message saying Wrong input .
Actually the project is larger than this but due to the pact that i can't provide it with backend so i need a small project that i can hadcode the data if i need that big one i must have a database which fot now its impossible for me .`,
}
    ,
    {
        title: "React todo app",
        discription: "This is a simple todo app built using React.ts and tailwind CSS where users can add, view, and manage their tasks efficiently.",
        link: 'suhaya-todo.netlify.app',
        linkName: "visit",
        technologies: ['React.ts', 'tailwind CSS'],
        howItWorks: `Users can add new tasks by typing into the input field and clicking the "Add" button. Each task is displayed in a list with options to mark it as completed or delete it. The app uses React state management to handle task additions, completions, and deletions dynamically. Tailwind CSS is used for styling the components, ensuring a responsive and visually appealing interface.`,
    },
    {
        title: 'eCommerce Product Page',
        discription: 'A modern eCommerce product page built with React.ts and styled using Tailwind CSS, featuring dynamic product displays and user interactions.',
        link: 'suhaya-e-commerce.netlify.app',
        linkName: 'visit',
        technologies: ['React.ts', 'Tailwind CSS'],
        howItWorks: `The product page showcases various products with images, descriptions, and pricing details. Users can select product options such as size and color, and add items to their cart. The page dynamically updates the cart contents and total price using React state management. Tailwind CSS ensures a sleek and responsive design, enhancing the overall user experience.`,
    },
    {
        title: 'Weather App',
        discription: 'A weather application built with React.ts and Tailwind CSS that provides real-time weather updates based on user location.',
        link: 'suhaya-react-weather-app.netlify.app',
        linkName: 'visit',
        technologies: ['React.ts', 'Tailwind CSS', 'API'],
        howItWorks: `The weather app allows users to enter a city name or use their current location to fetch real-time weather data from a weather API. The app displays current temperature, weather conditions, humidity, and wind speed. React.ts is used for building the user interface and managing state, while Tailwind CSS provides a clean and responsive design. The app updates the displayed information dynamically based on user input or location changes.`,
    },
    {
        title: 'Blog Platform',
        discription: 'A blogging platform developed with React.js and styled with vanilla CSS, enabling users to create, read,  and delete blog posts.',
        link: 'suhaya-reactjs-blog.netlify.app',
        linkName: 'visit',
        technologies: ['React.js', 'vanilla CSS'],
        howItWorks: `The blog platform allows users to create new blog posts through a form, which are then displayed in a list format. Users can click on individual posts to read the full content,  or delete them. React.js is utilized for building the interactive user interface and managing the application state, while vanilla CSS is used for styling the components. The platform provides a seamless experience for managing blog content dynamically.`,
    },
    {title:"Expense Tracker",
    discription:"An expense tracker application built with React.ts and styled using Tailwind CSS, allowing users to monitor their income and expenses.",
        link: "suhaya-ex-tra.netlify.app",
        linkName: "visit",
        technologies: ['React.ts', 'Tailwind CSS'],
        howItWorks:`The expense tracker app enables users to add income and expense entries through a simple form. Each entry is displayed in a list, showing the amount, category, and date. The app calculates and displays the total income, total expenses,  the current balance, and give statistics with charts based on balances and time  dynamically using React.ts for state management. Tailwind CSS is employed to create a clean and responsive design, enhancing user experience while tracking finances.`
    }

];

console.log(myProjects);
const projectContainer = document.querySelector('#projects')
console.log(projectContainer);
myProjects.map(project => {
const myHtml =  `
    <div class="project individualProject">
        <h3>${project.title}</h3>
        <p  class="projectIntro">${project.discription}</p>
        ${project.howItWorks ? `<h4  class="howItWorks">How It Works</h4><p>${project.howItWorks}</p>` : ''}
        <div class="technologies">
            ${project.technologies.map(tech => `<span class="tech">${tech}</span>`).join(', ')}
        </div>
        <a href="${project.link ? project.link : '#'}" target="_blank" class="project-link project-btn">${project.linkName}</a>
    </div>
`;
    console.log(myHtml);
    
    projectContainer.innerHTML += myHtml;
})