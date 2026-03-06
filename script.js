var arr = [
    {
        price: '$55/hr',
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFjZXxlbnwwfHwwfHx8MA%3D%3D",
        username: "Wade Wilson",
        post: "UI/UX designer",
        experience: "Epic Coder",
        skills: ["UI", "UX", "Photoshop", "Designer", "Android", "PHP"],
        description: "Wade is a 32 year old UI/UX designer. With an impressive portfolio behind him."
    },
    {
        price: '$32/hr',
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZmFjZXxlbnwwfHwwfHx8MA%3D%3D",
        username: "Maria Petrescu",
        post: "Mobile designer",
        experience: "Freelancer",
        skills: ["PHP", "AI", "Android", "Designer", "Developer"],
        description: "Maria is an android & IOS developer who worked at Apple for 6 years."
    },
    {
        price: '$60/hr',
        image: "https://images.unsplash.com/photo-1595956553066-fe24a8c33395?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fGZhY2V8ZW58MHx8MHx8fDA%3D",
        username: "John Vilium",
        post: "Software designer",
        experience: "Master",
        skills: ["Backend", "Database", "SQL", "R", "Android", "PHP"],
        description: "John is a 30 year old Backend developer. With a high experience behind him."
    },
    {
        price: '$50/hr',
        image: "https://plus.unsplash.com/premium_photo-1664536392779-049ba8fde933?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fGZhY2V8ZW58MHx8MHx8fDA%3D",
        username: "David Warn",
        post: "UI Designer",
        experience: "Epic Skills",
        skills: ["UI", "UX", "Photoshop", "Designer", "Android", "PHP"],
        description: "David is a 35 year old UI/UX designer. With a portfolio behind him."
    },
    {
        price: '$45/hr',
        image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=500&auto=format&fit=crop&q=60",
        username: "Sarah Connor",
        post: "Frontend Developer",
        experience: "Senior",
        skills: ["HTML", "CSS", "JavaScript", "React", "UI"],
        description: "Sarah is a frontend developer with strong experience in building responsive web applications."
    },
    {
        price: '$70/hr',
        image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=500&auto=format&fit=crop&q=60",
        username: "Michael Scott",
        post: "Product Designer",
        experience: "Lead Designer",
        skills: ["Figma", "UX Research", "Wireframe", "Prototype", "UI"],
        description: "Michael is a product designer specializing in user research and design systems."
    },
    {
        price: '$38/hr',
        image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=500&auto=format&fit=crop&q=60",
        username: "Emily Watson",
        post: "Web Developer",
        experience: "Intermediate",
        skills: ["JavaScript", "Node", "Express", "MongoDB"],
        description: "Emily focuses on full-stack JavaScript development with clean and scalable code."
    },
    {
        price: '$80/hr',
        image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=500&auto=format&fit=crop&q=60",
        username: "Daniel Brooks",
        post: "DevOps Engineer",
        experience: "Expert",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
        description: "Daniel helps teams automate deployment pipelines and manage cloud infrastructure."
    },
    {
        price: '$42/hr',
        image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=500&auto=format&fit=crop&q=60",
        username: "Sophia Martinez",
        post: "Graphic Designer",
        experience: "Creative Pro",
        skills: ["Illustrator", "Photoshop", "Branding", "UI"],
        description: "Sophia is a creative designer with a passion for branding and digital visuals."
    },
    {
        price: '$65/hr',
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60",
        username: "Robert King",
        post: "Backend Engineer",
        experience: "Senior",
        skills: ["Node", "SQL", "API", "System Design", "Security"],
        description: "Robert specializes in building secure and scalable backend systems."
    }
];

var body = document.querySelector("body");
let clutter = "";

arr.forEach(function(e) {

    // Skill logic
    let skillsHTML = "";
    if (e.skills.length > 3) {
        let firstThree = e.skills.slice(0, 3);
        firstThree.forEach(skill => {
            skillsHTML += `<span class="skill">${skill}</span>`;
        });
        skillsHTML += `<span class="skill more">+${e.skills.length - 3}</span>`;
    } else {
        e.skills.forEach(skill => {
            skillsHTML += `<span class="skill">${skill}</span>`;
        });
    }

    clutter += `
        <div class="card">
            <span>${e.price}</span>
            <img src="${e.image}" alt="">
            <h2>${e.username}</h2>
            <h3>${e.post}</h3>
            <h3 id="blue">${e.experience}</h3>
            <p>${e.description}</p>
            <div class="skills">
                ${skillsHTML}
            </div>
            <hr>
            <button>View Profile</button>
        </div>
    `;
});

body.innerHTML = clutter;
