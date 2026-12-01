
const title = document.querySelector("h1");

const WALK_SPEED = 3000; // 4 seconds

const description = document.getElementById("story-description");

const choices = document.getElementById("choices");

const character = document.getElementById("character");
const locationLabel = document.getElementById("location-label");
const family = document.getElementById("family");
const guard = document.getElementById("guard");


const aidWorkers = document.querySelectorAll(".aid-worker");

const guamWoman = document.getElementById("guam-woman");
const guamMan = document.getElementById("guam-man");

const americaPeople = document.getElementById("america-people");

function showAidWorkers() {
    aidWorkers.forEach(function(worker) {
        worker.style.display = "block";
    });
}

function hideAidWorkers() {
    aidWorkers.forEach(function(worker) {
        worker.style.display = "none";
    });
}

const brochurePopup = document.getElementById("brochure-popup");
const closeBrochure = document.getElementById("close-brochure");

closeBrochure.addEventListener("click", function() {
    brochurePopup.classList.add("hidden");
});

const howToPlay = document.getElementById("how-to-play");

const historyTextElement = document.getElementById("history-text");
const historySourceElement = document.getElementById("history-source");

function updateHistory(fact, source) {
    historyTextElement.textContent = fact;
    historySourceElement.textContent = source;
}


const gameScene = document.getElementById("scene");


let playerHistory = {
    leftVillage: false,
    experiencedDisplacement: false
};

// Change the background image

function changeBackground(imageName) {

    gameScene.style.backgroundImage =
        `url("${imageName}")`;

    // Show Vietnamese refugees only in Guam
    if (imageName === "guam.png") {
        guamWoman.style.display = "block";
        guamMan.style.display = "block";
    } else {
        guamWoman.style.display = "none";
        guamMan.style.display = "none";
    }
}

// Move the character to a new position

let walkingTimer;


function moveCharacter(x, y, locationName) {
    clearTimeout(walkingTimer);

    const currentX = parseFloat(character.style.left);

    // Only horizontal movement counts as walking
    const isMoving = !isNaN(currentX) && currentX !== x;

    // Stop old walking animation
    character.classList.remove("uphill");

    // Set vertical position instantly
    character.style.transition = "none";
    character.style.top = y + "%";

    // Force browser to register position
    void character.offsetWidth;

    // Restore horizontal-only movement
    character.style.transition = `left ${WALK_SPEED}ms linear`;

    if (isMoving) {
        character.classList.add("uphill");
    }

    // Walk horizontally
    character.style.left = x + "%";

    // Update location
    locationLabel.textContent = locationName;

    // Stop walking animation after movement
    if (isMoving) {
        walkingTimer = setTimeout(function() {
            character.classList.remove("uphill");
        }, WALK_SPEED);
    }
}


// SEPARATE FUNCTION: Move the guard
function moveGuard(x) {

    // Start guard offscreen on the left
    guard.style.transition = "none";
    guard.style.left = "-20%";

    // Show guard
    guard.style.display = "block";

    // Register starting position
    void guard.offsetWidth;

    // Walk horizontally into scene
    guard.style.transition = `left ${WALK_SPEED}ms linear`;

    // Start walking animation
    guard.classList.add("uphill");

    // Move guard to destination
    guard.style.left = x + "%";

    // Stop walking after arriving
    setTimeout(function() {
        guard.classList.remove("uphill");
    }, WALK_SPEED);
}
// Show a story scene with different choices
function showScene(sceneTitle, sceneText, options) {
    title.textContent = sceneTitle;
    description.textContent = sceneText;

    // Remove previous buttons
    choices.innerHTML = "";

    // Create buttons for the new choices
    options.forEach(function(option) {
        const button = document.createElement("button");

        button.textContent = option.text;

        button.addEventListener("click", option.action);

        choices.appendChild(button);
    });
}
// Begin the game
function startGame() {
    // Hide America characters when restarting
americaPeople.style.display = "none";
    family.style.transition = "none";
family.style.left = "1%";
family.style.top = "98%";
family.classList.remove("walking", "waving");
family.style.display = "block";
    stopFamilyWaving();
family.style.display = "block";
    family.style.display = "block";
hideAidWorkers();
character.classList.remove("face-left");
character.classList.remove("uphill");
clearTimeout(walkingTimer);

guard.style.display = "none";

howToPlay.style.display = "none";

updateHistory(
    "During the Vietnam War, violence and insecurity forced many Vietnamese families to make difficult decisions about whether to remain in their communities or move elsewhere. Experiences of displacement varied depending on age, gender, available resources, and local wartime conditions.",
    "Historical Source: Young, Korinek, and Nguyen (2021)"
);

    changeBackground("village.png");

character.style.transition = "none";
family.style.transition = "none";

    moveCharacter(27, 95, "Vietnamese Village — 1968");

    void character.offsetWidth;

character.style.transition =
    `left ${WALK_SPEED}ms linear`;

    showScene(
        "Chapter 1: Vietnam, 1968",
        "You live with your family in a rural Vietnamese village. Fighting has intensified in the surrounding region. Your family must make a difficult decision.",
        [
            {
                text: "Stay in your village",
                action: stayInVillage
            },
            {
                text: "Seek safety elsewhere",
                action: leaveVillage
            }
        ]
    );
}

// Choice 1: Stay home
function stayInVillage() {

    playerHistory.leftVillage = false;
playerHistory.experiencedDisplacement = false;

   // Keep character in the same position
character.classList.remove("uphill");

    showScene(
        "You Chose to Stay",
        "Your family remains in the village, hoping the fighting will subside. However, uncertainty continues, and daily life becomes increasingly difficult.",
        [
            {
                text: "Continue to 1975",
                action: chapterTwo
            }
        ]
    );
}

// Choice 2: Leave home
function leaveVillage() {

playerHistory.leftVillage = true;
playerHistory.experiencedDisplacement = true;

transitionToRoadWithFamily();

   function roadArrival() {
   

    showScene(
        "Leaving the Village",
        "You leave your village and begin walking toward safety.",
        [
            {
                text: "Continue to 1975",
                action: chapterTwo
            }
        ]
    );
}

function transitionToRoadWithFamily() {

    choices.innerHTML = "";

    const followDelay = 300;
    const familyExitSpeed = WALK_SPEED * 1.5;
    const familyRoadSpeed = WALK_SPEED;

    // First, main character walks out
    character.classList.remove("face-left");

    character.style.transition =
        `left ${WALK_SPEED}ms linear`;

    moveCharacter(115, 98, "Leaving the Village");

    // Main character and family leave together
moveFamily(115, 98, familyExitSpeed);

    // Wait until the family has left the village
    setTimeout(function(){

        changeBackground("road.png");

        // Reset both characters outside the new scene
        character.style.transition = "none";
        character.style.left = "-20%";
        character.style.top = "85%";

        family.style.transition = "none";
        family.style.left = "-40%";
        family.style.top = "98%";
        family.style.display = "block";

        family.classList.remove("walking");

        void character.offsetWidth;
        void family.offsetWidth;

        // Main character enters first
        character.style.transition =
            `left ${WALK_SPEED}ms linear`;

        moveCharacter(55, 95, "Road to Safety");

        // Family follows behind at normal speed
        setTimeout(function() {
            moveFamily(28, 98, familyRoadSpeed);
        }, followDelay);

        // Show the road scene after everyone arrives
        setTimeout(function() {

            character.classList.remove("uphill");
            family.classList.remove("walking");

            roadArrival();

        }, followDelay + familyRoadSpeed);

    }, familyExitSpeed);
}

   
}

// Chapter 2

function chapterTwo() {

updateHistory(
    "Vietnamese migration did not begin with the Fall of Saigon in 1975. Vietnamese people had traveled to the United States before the war ended, although immigration restrictions and racial barriers shaped their opportunities.",
    "Historical Source: Charles Keith (2019)"
);

    let historyText = "";

    if (playerHistory.leftVillage) {
        historyText =
            "Your family previously left its village because of the fighting. You have experienced displacement. ";
    } else {
        historyText =
            "Your family remained in its village despite the fighting. ";
    }

   // Stop walking and face the family
character.classList.remove("uphill");
character.classList.add("face-left");

    console.log("Chapter 2 started");

    showScene(
        "Chapter 2: The Fall of Saigon",

        historyText +
        "April 1975. The war is ending. Some Vietnamese families attempt to evacuate, while others remain in Vietnam.",

        [
            {
                text: "Attempt evacuation",
                action: evacuationPath
            },
            
        ]
    );

    console.log("Chapter 2 displayed successfully");
}


// Evacuation route


   
function evacuationPath() {
waveFamily();
    updateHistory(
        "The Fall of Saigon in April 1975 marked the end of the Vietnam War. During the evacuation, access to transportation and connections to American organizations shaped who could leave. Not all Vietnamese people had the same opportunities to escape.",
        "Historical Source: Heather Marie Stur (2015)"
    );

    // Walk off Chapter 2 screen, then enter evacuation scene
   transitionScene(
    "evacuation.png",
    72,
    94,
    "Evacuation — April 1975",
    evacuationArrival,
    "right"
);
}

function evacuationArrival() {

    guard.style.display = "none";

    showScene(
        "Chapter 3: The Evacuation",

        "April 1975. Saigon is falling. Your family stays in Vietnam while you reach an evacuation checkpoint, where military vehicles, aircraft, and crowds signal the chaos of departure. Transportation is limited, and the future is uncertain.",

        [
            {
                text: "Seek information about evacuation",
                action: seekEvacuation
            },
            {
                text: "Remain with your family",
                action: returnToFamily
            }
        ]
    );
}


    

function speakToGuard() {

    // Hide buttons while approaching the guard
    choices.innerHTML = "";

    // Face the guard
    character.classList.add("face-left");

    // Walk toward the guard at ground level
    moveCharacter(24, 94, "Military Checkpoint");

    // Wait until the character reaches the guard
    setTimeout(function() {

        character.classList.remove("uphill");
        character.classList.add("face-left");

        showScene(
            "Speaking with the Guard",

            "The guard explains that evacuation transportation is limited and the situation is changing rapidly. He offers you an information sheet describing possible evacuation procedures. He warns that receiving information does not guarantee departure.",

            [
                {
                    text: "Accept the Information Sheet",
                    action: receiveBrochure
                }
            ]
        );

    }, WALK_SPEED);
}



function transitionScene(image, x, y, location, nextScene, enterFrom = "left") {

    // Hide decision buttons during movement
    choices.innerHTML = "";

    // Face right when exiting
    character.classList.remove("face-left");

    // Only animate horizontal movement
    character.style.transition =
        `left ${WALK_SPEED}ms linear`;

    // Walk off the current screen
    moveCharacter(115, parseFloat(character.style.top) || 84, location);

    setTimeout(function() {

        // Change background
        changeBackground(image);

if (image === "village.png") {

    // Restore family to original village position
    family.style.transition = "none";
    family.style.left = "1%";
    family.style.top = "98%";
    family.style.display = "block";

    // Start waving when character enters village
    family.classList.remove("walking");
    family.classList.add("waving");

}

        if (image === "road.png") {

    family.style.transition = "none";
    family.style.left = "-40%";
    family.style.top = "85%";
    family.style.display = "block";

    void family.offsetWidth;
//Walk into the road scene
    moveFamily(12, 85);

    // Keep the walking sprite active until arrival


console.log("Family walking:", family.classList.contains("walking"));
}

if (
    image === "village.png" ||
    (image === "road.png" && playerHistory.leftVillage)
) {
    family.style.display = "block";
} else {
    family.style.display = "none";
}

        // Show workers only at Camp Pendleton
        if (image === "pendleton.png") {
            showAidWorkers();
        } else {
            hideAidWorkers();
        }
if (image === "america.png") {
    americaPeople.style.display = "block";
} else {
    americaPeople.style.display = "none";
}
        // Hide guard outside evacuation
        
    // Show guard only in the evacuation scene
   // Keep guard hidden until his entrance is triggered
guard.style.display = "none";
    

        // Instantly position character outside new scene
        character.style.transition = "none";

        if (enterFrom === "right") {
            character.style.left = "115%";
        } else {
            character.style.left = "-20%";
        }

        // Set vertical position instantly, without walking uphill
        character.style.top = y + "%";

        // Force browser to register position
        void character.offsetWidth;

        // Restore horizontal walking speed
        character.style.transition =
            `left ${WALK_SPEED}ms linear`;

        // Face direction of entry
        if (enterFrom === "right") {
            character.classList.add("face-left");
        } else {
            character.classList.remove("face-left");
        }

        // Walk horizontally into the next scene
        moveCharacter(x, y, location);

        setTimeout(function() {

            // Stop facing left after arriving
            character.classList.remove("face-left");

            // Display new chapter
            nextScene();

        }, WALK_SPEED);

    }, WALK_SPEED);
}

       
 
function receiveBrochure() {

brochurePopup.classList.remove("hidden");

    showScene(
        "Evacuation Information Received",

        "You examine the information sheet. It describes the uncertainty surrounding evacuation, possible transportation arrangements, and temporary refugee processing after departure. You must now decide whether to continue seeking passage.",

        [
            
                
{
    text: "Continue to refugee processing",
    action: function() {
        transitionScene(
            "guam.png",
            55,
            98,
            "Guam — Refugee Camp, 1975",
            guamArrival,
            "right"
        );
    }
}

            ,
           {
    text: "Stay with your family",
    action: returnToFamily
}
        ]
    );
}


function seekEvacuation() {

    // Hide buttons while the guard enters
    choices.innerHTML = "";

    // Player faces the approaching guard
    character.classList.add("face-left");

    // Guard walks in from the left
    moveGuard(12);

    // Wait for the guard to arrive
    setTimeout(function() {

        showScene(
            "The Evacuation Checkpoint",

            "A military guard approaches the checkpoint. You hope to learn whether you can leave Vietnam.",

            [
                {
                    text: "Speak to the Guard",
                    action: speakToGuard
                },
                {
                    text: "Return to your family",
                    action: returnToFamily
                }
            ]
        );

    }, WALK_SPEED);
}






function returnToFamily() {

    choices.innerHTML = "";

    // Keep family hidden while leaving current scene
    family.style.display = "none";

    // Walk out of current scene to the right
    transitionScene(
        "village.png",
        27,
        95,
        "Vietnam — Returning Home",
        function() {

            // Stop character movement
            character.classList.remove("uphill");

            // Face left toward family
            character.classList.add("face-left");
stopFamilyWaving();
family.classList.remove("waving");
            // Show return-home story
            remainPath();

        },
        "right"
    );
}





function remainPath() {

guard.style.display = "none";

    // Change background back to Vietnam
    changeBackground("village.png");
   

    // Update historical context
    updateHistory(
        "After the war ended in 1975, many Vietnamese people remained in Vietnam. The country experienced major political, economic, and social changes. Some families faced difficult conditions, while others worked to rebuild their communities. The experiences of those who stayed were diverse.",
        "Historical Context: Postwar Vietnam"
    );

    showScene(
        "Remaining in Vietnam",

        "You and your family remain in Vietnam after the war. Although the fighting has ended, your future remains uncertain. Political changes, economic hardships, and the challenge of rebuilding shape everyday life.",

        [
            
{
    text: "Reflect on your journey",
    action: vietnamEnding
},
            
        ]
    );
}


// Arrival in America

function americaPath() {

    hideAidWorkers();
updateHistory(
    "The United States presented its 1975 refugee response as a humanitarian effort, but refugee admission and resettlement were also connected to the political aftermath of American military involvement in Vietnam. The experiences and preferences of refugees did not always align with U.S. government objectives.",
    "Historical Source: Heather Marie Stur (2015)"
);

 

    showScene(
        "Chapter 6: Building a New Life",

        "After receiving sponsorship and leaving Camp Pendleton, you begin rebuilding your life in the United States. Although you have reached a new country, resettlement presents challenges involving employment, language, cultural adjustment, and maintaining connections to Vietnam.",

        [
            {
                text: "Search for employment",
                action: employmentPath
            },
            {
                text: "Connect with the Vietnamese community",
                action: communityPath
            }
        ]
    );
}


function employmentPath() {

    // Hide decisions while walking
    choices.innerHTML = "";

    // Face the Vietnamese American men
    character.classList.add("face-left");

    // Walk toward them, leaving some space
    moveCharacter(37, 95, "Employment Search");

    // Wait until the character arrives
    setTimeout(function() {

        // Stop walking and face the men
        character.classList.remove("uphill");
        character.classList.add("face-left");

        // Display the employment story
        showScene(
            "Finding Employment",

            "You search for work while adapting to a new language and unfamiliar surroundings. You approach two Vietnamese Americans who share information about local employment opportunities. Building a new life involves challenges, but community connections can provide valuable support.",

            [
                {
                    text: "Reflect on your journey",
                    action: americaEnding
                }
            ]
        );

    }, WALK_SPEED);
}


function communityPath() {

    // Hide choices while character walks
    choices.innerHTML = "";

    // Face left toward the Vietnamese Americans
    character.classList.add("face-left");

    // Walk to the same position as employmentPath()
    moveCharacter(39, 95, "Vietnamese Community");

    // Wait until walking finishes
    setTimeout(function() {

        // Stop walking and remain facing left
        character.classList.remove("uphill");
        character.classList.add("face-left");

        // Display community-specific dialogue
        showScene(
            "Connecting with the Vietnamese Community",
            "You connect with Vietnamese Americans who have established lives in the United States. They share their experiences of adapting to a new country while preserving their language, traditions, and cultural identity. These community connections provide a sense of belonging and support as you begin building your new life.",
            [
                {
                    text: "Reflect on your journey",
                    action: americaEnding
                }
            ]
        );

    }, WALK_SPEED);
}



function vietnamEnding() {
   

    updateHistory(
        "The end of the Vietnam War in 1975 did not end every family's struggles. Those who remained in Vietnam experienced political, economic, and social changes. Their experiences were diverse, and many worked to rebuild their lives and communities.",
        "Historical Context: Postwar Vietnam"
    );

    showScene(
        "Ending A: Remaining in Vietnam",

        "Your family remains in Vietnam. The war has ended, but rebuilding your life brings new challenges. You continue living in your homeland, surrounded by familiar traditions and memories of the conflict. Your story reminds us that not every Vietnamese family left the country after 1975.",

        [
    {
        text: "View Credits",
        action: showCredits
    }
]
    );
}

function americaEnding() {
    changeBackground("america.png");
    // Keep the character in his current position
character.classList.remove("uphill");
character.classList.add("face-left");

    updateHistory(
        "Vietnamese refugee resettlement in 1975 involved military processing centers, humanitarian organizations, and sponsorship arrangements. U.S. humanitarian efforts were also shaped by the political aftermath of the Vietnam War.",
        "Historical Source: Heather Marie Stur (2015)"
    );

    showScene(
        "Ending B: A New Life in America",

        "After leaving Vietnam, passing through refugee processing, and beginning your life in the United States, you face the challenges of starting over. Finding work, maintaining Vietnamese traditions, and forming community connections become part of your journey. Your story demonstrates how migration is not simply about reaching a destination, but also about rebuilding a sense of belonging.",

        [
            {
              
    text: "View Credits",
    action: showCredits
}
            
        ]
    );
}



// Activate the Start Game button
document.getElementById("startButton")
    .addEventListener("click", startGame);



function guamArrival() {

    // Change background to Guam
    changeBackground("guam.png");

    // Hide the checkpoint guard
    guard.style.display = "none";

    // Update historical context
    updateHistory(
        "During Operation New Life in 1975, Guam became a major temporary processing location for Vietnamese evacuees. While many refugees continued toward resettlement in the United States, others sought to return to Vietnam.",
        "Historical Source: Heather Marie Stur (2015)"
    );

    // Display Chapter 4
    showScene(
        "Chapter 4: An Uncertain Future",

        "After evacuation from Vietnam, you arrive at a temporary refugee facility on Guam. American military personnel provide food, shelter, and assistance with processing. However, you are separated from your homeland, and your future remains uncertain. Some Vietnamese evacuees hope to settle in America, while others want to return to Vietnam.",

        [
            {
                text: "Continue toward U.S. resettlement",
                action: seekResettlement
            },
            {
                text: "Explore returning to Vietnam",
                action: exploreRepatriation
            }
        ]
    );
}



function seekResettlement() {
    showScene(
        "Seeking Resettlement",

        "You decide to continue toward the United States. However, you must navigate immigration processing, temporary camps, and the uncertainty of finding a sponsor.",

        [
            {
                text: "Continue to Camp Pendleton",
                action: function() {
                    
transitionScene(
    "pendleton.png",
    75,
    95,
    "Camp Pendleton — California, 1975",
    pendletonArrival,
    "right"
);

                }
            }
        ]
    );
}

        
    


function exploreRepatriation() {
    showScene(
        "A Desire to Return Home",
        "You learn that some Vietnamese evacuees on Guam are seeking permission to return to Vietnam. Many hope to reunite with family members they left behind, but repatriation requires negotiations and approval.",
        [
            {
                text: "Reconsider U.S. resettlement",
                action: seekResettlement
            },
            {
    text: "Return to Your Family",
    action: returnToFamily
}
        ]
    );
}


function pendletonArrival() {
showAidWorkers();
    changeBackground("pendleton.png");

    guard.style.display = "none";

    updateHistory(
        "In 1975, Camp Pendleton in California was one of several U.S. military facilities used to temporarily house Vietnamese refugees. Refugees often relied on sponsorship arrangements involving families, religious organizations, and voluntary agencies to begin resettlement.",
        "Historical Source: Heather Marie Stur (2015)"
    );

    showScene(
        "Chapter 5: A New Beginning?",

        "After traveling from Guam, you arrive at Camp Pendleton in California. Temporary accommodations provide shelter while refugees wait for the next stage of resettlement. Finding a sponsor is an important step toward leaving the camp and beginning life in an American community.",

        [
            {
                text: "Seek help from a sponsoring organization",
                action: organizationSponsor
            },
            {
                text: "Ask about relatives in America",
                action: familySponsor
            }
        ]
    );
}

function organizationSponsor() {

    // Hide buttons while walking
    choices.innerHTML = "";

    // Face left while walking toward the workers
// Turn left without changing position
character.classList.add("face-left");

// Begin walking from his current position
requestAnimationFrame(function() {
    moveCharacter(60, 95, "Sponsorship Office");
});

    // Wait until he reaches them
    setTimeout(function() {

        // Stop walking
        character.classList.remove("uphill");

        // Face the aid workers
        character.classList.add("face-left");

        // Display the conversation
        showScene(
            "Seeking Sponsorship",

            "You ask a humanitarian organization for assistance. During the 1975 refugee resettlement effort, churches, charities, and volunteer organizations helped sponsor Vietnamese refugees and connect them with housing and other resources.",

            [
                {
    text: "Continue toward resettlement",
    action: function() {
        transitionScene(
            "america.png",
            65,
            95,
            "United States — Resettlement",
            americaPath,
            "right"
        );
    }
},
            ]
        );

    }, WALK_SPEED);
}


function familySponsor() {
     // Hide buttons during movement
    choices.innerHTML = "";

    // Turn toward the aid workers
    character.classList.add("face-left");

    // Walk left without changing ground level
    moveCharacter(59, 95, "Family Sponsorship");

    // Wait until he reaches the workers
    setTimeout(function() {

        character.classList.remove("uphill");
        character.classList.add("face-left");

        // Your existing showScene() goes here

    


           showScene(
            "Searching for Family Connections",
            "You ask whether relatives or community contacts in the United States might help you settle into your new life.",
            [
                {
                    text: "Continue toward resettlement",
                    action: function() {
                        transitionScene(
                            "america.png",
                            65,
                            95,
                            "United States — Resettlement",
                            americaPath,
                            "right"
                        );
                    }
                }
            ]
        );

    }, WALK_SPEED);
}

function waveFamily() {
    family.classList.add("waving");
}

function stopFamilyWaving() {
    family.classList.remove("waving");
}


let familyWalkingTimer;


function moveFamily(x, y, duration = WALK_SPEED * 1.5) {

    clearTimeout(familyWalkingTimer);

    family.style.display = "block";
    family.classList.remove("waving");
    family.classList.add("walking");

    family.style.transition = `left ${duration}ms linear`;

    family.style.top = y + "%";
    family.style.left = x + "%";

    familyWalkingTimer = setTimeout(function() {
        family.classList.remove("walking");
    }, duration);
}


function showCredits() {

    const creditsScreen =
        document.getElementById("credits-screen");

    creditsScreen.classList.remove("hidden");
    creditsScreen.style.display = "flex";
}

// Instantly restart the entire game
document.getElementById("credits-play-again")
    .addEventListener("click", function() {

        window.location.reload();

    });
