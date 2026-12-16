


const hemoglobinButtons = document.querySelectorAll(
    ".hemoglobin-types button"
);

const infoTitle = document.querySelector(
    ".hemoglobin-info h3"
);

const infoText = document.querySelector(
    ".hemoglobin-info p"
);

const hemoglobinInfo = {

    AA: {
        title: "AA - Hémoglobine habituelle",

        description: "Le profil AA correspond au profil habituel de l'hémoglobine adulte. La personne ne possède pas le variant S associé à la drépanocytose."
    },

    AS: {
        title: "AS - Trait drépanocytaire",

        description: "Le profil AS signifie que la personne possède une copie du gène A et une copie du gène S. Elle est porteuse du trait drépanocytaire, mais n'est généralement pas atteinte de la maladie. Elle peut transmettre le gène S à ses enfants."
    },

    AC: {
        title: "AC - Trait hémoglobine C",

        description: "Le profil AC signifie que la personne possède une copie du gène A et une copie du gène C. Elle est porteuse du variant C, mais n'est généralement pas atteinte d'une maladie liée à l'hémoglobine C."
    },

    SS: {
        title: "SS - Drépanocytose",

        description: "Le profil SS correspond à une forme de drépanocytose. Il est associé à la présence de deux copies du variant S. Un suivi médical régulier est nécessaire."
    },

    SC: {
        title: "SC - Drépanocytose",

        description: "Le profil SC correspond à une forme de drépanocytose associée à deux variants différents : S et C. Les manifestations peuvent varier d'une personne à l'autre. Un suivi médical est important."
    }

};




for (let i = 0; i < hemoglobinButtons.length; i++) {

    hemoglobinButtons[i].onclick = function () {

        const selectedType = hemoglobinButtons[i].textContent.trim();

        const selectedInfo = hemoglobinInfo[selectedType];

        if (selectedInfo) {

           
            infoTitle.textContent = selectedInfo.title;

            infoText.textContent = selectedInfo.description;

           

            const infoBox = document.querySelector(".hemoglobin-info");

            infoBox.classList.remove("animate-info");

            void infoBox.offsetWidth;

            infoBox.classList.add("animate-info");

        }


        

        for (let j = 0; j < hemoglobinButtons.length; j++) {

            hemoglobinButtons[j].classList.remove("active");

            hemoglobinButtons[j].setAttribute(
                "aria-pressed",
                "false"
            );

        }


       
        hemoglobinButtons[i].classList.add("active");

        hemoglobinButtons[i].setAttribute(
            "aria-pressed",
            "true"
        );

    };

}




const heroButton = document.querySelector(".hero-button");

const hemoglobinSection = document.querySelector(".hemoglobin");

if (heroButton && hemoglobinSection) {

    heroButton.onclick = function () {

        hemoglobinSection.scrollIntoView({

            behavior: "smooth"

        });

    };

}




const animatedSections = document.querySelectorAll(
    ".hero, .about, .video, .hemoglobin, .awareness, .resources, .faq, .punnett"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    animatedSections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

} else {

    

    animatedSections.forEach(function (section) {

        section.classList.add("show");

    });

}



const parent1 = document.querySelector("#parent1");

const parent2 = document.querySelector("#parent2");

const calculateButton = document.querySelector("#calculatePunnett");

const punnettCells = [

    document.querySelector("#result1"),

    document.querySelector("#result2"),

    document.querySelector("#result3"),

    document.querySelector("#result4")

];

const punnettSummary = document.querySelector("#punnettSummary");




function organizeGenotype(allele1, allele2) {

    const order = {

        A: 1,

        S: 2,

        C: 3

    };

    const alleles = [allele1, allele2];

    alleles.sort(function (a, b) {

        return order[a] - order[b];

    });

    return alleles.join("");

}



function calculateGenetics() {

    const allelesParent1 = parent1.value.split("");

    const allelesParent2 = parent2.value.split("");

    const possibilities = [];



    for (let i = 0; i < allelesParent1.length; i++) {

        for (let j = 0; j < allelesParent2.length; j++) {

            const genotype = organizeGenotype(

                allelesParent1[i],

                allelesParent2[j]

            );

            possibilities.push(genotype);

        }

    }



    for (let i = 0; i < possibilities.length; i++) {

        punnettCells[i].textContent = possibilities[i];

        punnettCells[i].classList.remove("result-pop");

        punnettCells[i].style.animationDelay = (i * 0.15) + "s";

        void punnettCells[i].offsetWidth;

        punnettCells[i].classList.add("result-pop");

    }



    const counts = {};

    for (let i = 0; i < possibilities.length; i++) {

        const genotype = possibilities[i];

        if (counts[genotype]) {

            counts[genotype]++;

        } else {

            counts[genotype] = 1;

        }

    }



    let summary = "";

    for (const genotype in counts) {

        const percentage = counts[genotype] / 4 * 100;

        summary += genotype + " : " + percentage + " %\n";

    }


    

    punnettSummary.textContent = summary;

}



if (calculateButton && parent1 && parent2) {

    calculateButton.onclick = calculateGenetics;

    // Calcul initial

    calculateGenetics();

}
