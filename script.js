document.addEventListener("DOMContentLoaded", () => {
    const words = [
        // English Words
        // "Mind", "Late", "Secret", "Stone", "Money", "Clash", "Rose", "Morning", "Sleep", "Game", "Ear", "Travel", 
        // "Figure", "Spider", "Sincerity", "Seniors", "Efficient", "Bullet", "Lonely", "Equal", "Request", "Assemble",
        //  "Field", "Week", "Miss", "Dawn", "Success", "Gentle", "Need", "Cry", "Push", "Task", "Quarrelling", "Challenge",
        //   "Keen", "Rumour", "Crazy", "Zero", "Joy", "Pale", "Society", "State", "Designation", "President", "Blow", "Check",
        //    "Alarm", "Corruption", "Newspaper", "Sorrow", "Death", "Judge", "Grass", "Crowd", "Lip", "Police", "Study", 
        //    "Wide", "Surplus", "Discipline", "Clerk", "Respect", "Father", "Embrace", "Gun", "Freedom", "Air", "Alert",
        //     "Hell", "Tear", "Observe", "Smart", "Laugh", "Soap", "Land", "Danger", "Soul", "Democracy", "Drive", "Deep",
        //      "Company", "Sacrifice", "Whim", "Confidence", "Liberty", "Blueprint", "Risk", "Impossible", "Problem", "Brief",
        //       "Injured", "Good", "Rifle", "Enjoy", "Neglect", "Precaution", "Carbon", "Behaviour", "Dislike", "Rest", "Club",
        //        "Lead", "Defeat", "Sex", "Evening", "Liar", "Fine", "Courage", "Wear", "Victim", "Spoil", "Nation", "Friend", 
        //        "Mother", "Girl", "Fall", "Education", "Water", "Blade", "Male", "War", "Follow", "Tug", "Agony", "Rebel",
        //         "Supreme", "Hurt", "Culprit", "Kick", "Boast", "Question", "Harbour", "Arrange", "Assure", "Past", "Attempt",
        //          "Award", "Affection", "Heaven", "Admire", "Hold", "Gift", "Lady", "Will", "Race", "Lie", "Honest", "Escape",
        //           "Youth", "Spring", "Colour", "Conquer", "Fair", "Mix", "Arm", "Slow", "Dummy", "Suicide", "Advantage", 
        //           "Difficult", "Adopt", "Morality", "Manner", "Cruel", "Jump", "Old", "Holiday", "Co-operation", "Battle", 
        //           "Dignity", "Hit", "Enemity", "Even", "Control", "Lack", "Duel", "Adversity", "Woman", "Obscure", "Strict",
        //            "Audience", "Act", "Word", "Oppression", "Excite", "Busy", "Black", "Revolt", "Sign", "Orphan", 
        //            "Obedient", "Wine", "Season", "Reaction", "Beard", "Comfort", "Weep", "Cute", "Pain", "Wrong", "Bridge",
        //             "Virgin", "Zeal", "Alive", "Whisky", "Punishment", "End", "Lazy", "Famous", "Cinema", "Blood", "Ghost", 
        //             "Quality", "Hope", "Goal", "Rural", "Box", "Journey", "Create", "Move", "Delight", "City", "Guard", 
        //             "Park", "Sharp", "Killer", "Complain", "Trance", "Penalty", "Treat", "Worry", "Faith", "Unity", "Kiss",
        //              "Milk", "Horse", "Politics", "Dew", "Worse", "Nature", "Country", "Darling", "Anger", "Party", 
        //              "Children", "Bag", "Failure", "Rain", "Bold", "Aloof", "Pistol", "Regular", "Warm", "God", "Naughty",
        //               "Confuse", "Sun", "Hand", "Plan", "Slave", "Doctor", "Sea", "Climb", "Machine", "Music", "Flag", 
        //               "Dream", "Habit", "Careless", "Song", "Duty", "Dacoit", "Beautiful", "Dead", "Stick", "Absent", 
        //               "Baby", "Beast", "Best", "Brain", "Character", "Citizen", "Clock", "Up", "Principle", "Mistake",
        //                "Help", "Negotiation", "Flower", "Life", "Lovely", "Happy", "Responsibility", "Natural", "Sympathy", 
        //                "Poor", "Absolute", "Cover", "Martyr", "Knife", "Dark", "Bad", "Story", "Make", "Criticism", 
        //                "Childhood", "Future", "Overcome", "Luck", "Obtain", "Use", "Coward"
             "ANNOY", "MORNING", "LEISURE", "PUNCTUAL", "ROUTINE", "RIGHT", "SILENT", "STRUGGLE", "ZEALOUS", "VICTORY", "AGREE", 
             "PROSPERITY", "FRIEND", "CLOUDS", "LITTLE", "LOST", "WELL", "GOLD", "STONE", "LONG", "STITCH", "REAP", "KNOWN", "BITE",
              "COMPANY", "BLOOD", "CLEANLINESS", "ACCORDING", "EVERY", "MIND", "LATE", "CLASH", "FIGURE", "TASK", "QUARRELLING", 
              "RUMOR", "BLOW", "CHECK", "ALARM", "LIP", "SURPLUS", "DEEP", "WHIM", "PRECAUTION", "SEX", "NATION", "EXAMPLE", 
              "FIRST", "GOD", "POLICY", "POWER", "MANY", "ALONE", "INVENTION", "FAILURES", "OUT", "SWEET", "HUMAN", "UNITED", 
              "UNITY", "VIRTUE", "ATTENTION", "MALE", "SUPREME", "DUMMY", "ADOPT", "MANNER", "EVEN", "LACK", "DUEL", "OBSCURE",
               "AUDIENCE", "OPPRESSION", "REVOLT", "SIGN", "BOX", "MOVE", "DEW", "WORSE", "CONFUSE", "SLAVE", "CLIMB", "DASH", 
               "MEMBER", "CHANGE", "TRENCH", "DECIDE", "DARK", "UPS", "FIRE", "INVESTIGATE", "SPOON", "EJECT", "INFINITE", 
               "POLITICS", "DISAPPEAR", "MISGUIDE", "OFFENSE", "FATE", "BENEFIT", "BALY", "PIN", "SCENE", "THINK", "UNFAIR",
                "TEST", "TACKLE", "GREED", "BLANKET", "CHILDHOOD", "OVERCOME", "TRADITION", "PRESENT", "SHADE", "BUTTER", 
                "EARTHQUAKE", "FINISH", "DEMAND", "LAZY", "CYCLE", "HURT", "AWARD", "BEARD", "STRAW", "GUILTY", "IMITATIVE", 
                "VANITY", "CRITICS", "DICTATOR", "POUNCE", "PREJUDICE", "BLAST", "MAKE", "LUCK", "BEWARE", "CAMEL", "CATCH", 
                "CLOCK", "HUMBLE", "DEFECT", "SOAP", "RISK", "DOWN", "CUTE", "YOUTH", "ACT", "KICK", "MIX", "EXCITE", "HOLD",
                 "HUG", "OBJECTION", "ATTEMPT", "MOTIVATE", "MOON", "FINE", "SEA", "CARELESS", "PENALTY", "RIVAL", "AMUSE",
                  "AMATEUR", "MILD", "HARBOR", "AGONY", "BLUFF", "CONQUER", "GEM", "POLL", "ACTUAL", "HUNGER", "ESCAPE", 
                  "EFFICIENCY", "CROWD", "MISS", "TOUGH", "DAWN", "SPADLE", "TEMPLE", "TUTOR", "ROPE", "FAMINE", "COURIER", 
                  "KNOCK", "HARSH", "STRESS"

    ];

    let selectedWords = [];
    let currentIndex = 0;
    let interval;
    let time = 0;

    const wordDisplay = document.getElementById("word-display");
    const startBtn = document.getElementById("start-btn");
    const timerBg = document.getElementById("timer-bg");

    function pickWords() {
        const englishWords = words.filter(word => /^[A-Za-z]/.test(word));
        const banglaWords = words.filter(word => /[^\x00-\x7F]/.test(word));

        const shuffledEnglish = englishWords.sort(() => 0.5 - Math.random()).slice(0, 80);

        selectedWords = [...shuffledEnglish].sort(() => 0.5 - Math.random());
    }

    function startFlash() {
        pickWords();
        startBtn.disabled = true;
        currentIndex = 0;
        time = 0;

        wordDisplay.textContent = selectedWords[currentIndex];
        timerBg.textContent = `${time}s`;

        interval = setInterval(() => {
            time++;
            timerBg.textContent = `${time}s`;

            if (time % 10 === 0) {
                currentIndex++;
                if (currentIndex >= selectedWords.length) {
                    clearInterval(interval);
                    wordDisplay.textContent = "Finished!";
                    startBtn.disabled = false;
                } else {
                    wordDisplay.textContent = selectedWords[currentIndex];
                }
            }
        }, 1000);
    }

    startBtn.addEventListener("click", startFlash);
});
