document.addEventListener('DOMContentLoaded', () => {

    // --- DỮ LIỆU BÀI THI (4 PHẦN TỪ FILE BẠN GỬI) ---
    const testData = [
        // --- PART 1: Peter Fuller / Mountain Biking ---
        {
            id: 0,
            title: "Part 1:  Fuller & Mountain Biking",
            passage: `
               
                <p>There’s a popular idea that artists are not supposed to be into sport, but mountain biking is a huge part of my life. It gets me out of my studio, and into the countryside. But more importantly, racing along as fast as you can leaves you no time to worry about anything that’s going on in your life. You’re too busy concentrating on not crashing. The only things you pay attention to are the pain in your legs and the rocks on the path in front of you.</p>
                
                <p>I’m in my sixties now, but I started cycling when I was a kid. In the summer my friends and I would ride our bikes into the woods and see who was brave enough to go down steep hills, or do big jumps. The bikes we had then weren’t built for that, and often broke, so I used to draw pictures of bikes with big thick tyres that would be strong enough for what we were doing. <b><u>They</u></b> looked just like modern mountain bikes. However, it wasn't until many years later that someone actually invented one. By the 1980s, they were everywhere.</p>
                
                <p>At that time I <b><u>was into</u></b> skateboarding. I did <b><u>that</u></b> for a decade until falling off onto hard surfaces started to hurt too much. Mountain biking seemed a fairly safe way to keep fit, so I took that up instead. I made a lot of friends, and got involved in racing, which gave me a reason to train hard. I wanted to find out just how fit and fast I could get, which turned out to be fairly quick. I even won a couple of local races.</p>
                
                <p>In the end I stopped racing, mainly because I knew what it could mean to my career if I had a bad crash. But I still like to do a three hour mountain bike ride every week. And if I'm out cycling in the hills and see a rider ahead, I have to beat them to the top. As I go past I imagine how surprised they would be if they knew how old I am.</p>
            `,
            questions: [
                { id: 1, text: "1. Peter enjoys mountain biking because", type: 'mcq', options: ["A. it gives him the opportunity to enjoy the views", "B. he can use the time to plan his work", "C. he is able to stop thinking about his problems", "D. it helps him to concentrate better"], answer: "C" },
                { id: 2, text: "2. What does Peter say about cycling during his childhood?", type: 'mcq', options: ["A. He is sorry he didn’t take more care of his bike.", "B. His friends always had better quality bikes than he did.", "C. His bike wasn’t suitable for the activities he was doing.", "D. He was more interested in designing bikes than riding them."], answer: "C" },
                { id: 3, text: "3. What does the word ‘<b><u>they</u></b>’ in paragraph 2 refer to?", type: 'mcq', options: ["A. Peter’s friends", "B. mountain bikes", "C. pictures of bikes", "D. big thick tyres"], answer: "C" },
                { id: 4, text: "4. Peter says he returned to cycling after several years", type: 'mcq', options: ["A. because he had become unfit", "B. so that he could enter races", "C. in order to meet new people", "D. to replace an activity he had given up"], answer: "D" },
                { id: 5, text: "5. The phrase ‘<b><u>was into</u></b>’ in paragraph 3 is closest in meaning to", type: 'mcq', options: ["A. was interested in", "B. went", "C. was afraid of", "D. stopped"], answer: "A" },
                { id: 6, text: "6. What does the word ‘<b><u>that</u></b>’ in paragraph 3 refer to?", type: 'mcq', options: ["A. skateboarding", "B. racing", "C. mountain biking", "D. hiking"], answer: "A" },
                { id: 7, text: "7. According to Peter, which of the following is NOT an advantage of mountain biking?", type: 'mcq', options: ["A. keeping fit", "B. making friends", "C. joining a race", "D. training hard"], answer: "C" },
                { id: 8, text: "8. How does Peter feel about cycling now?", type: 'mcq', options: ["A. He is proud that he is still so fast.", "B. He is keen to do less now that he is older.", "C. He regrets the fact that he can no longer compete.", "D. He wishes more people were involved in the sport."], answer: "A" },
                { id: 9, text: "9. In paragraph 4, what does Peter mean when he says, ‘I knew what it could mean to my career if I had a bad crash’?", type: 'mcq', options: ["A. He was too old.", "B. Accidents could happen.", "C. Accidents would not be good for his job.", "D. His job could have a bad crash."], answer: "C" },
                { id: 10, text: "10. What would be a good introduction to this article?", type: 'mcq', options: ["A. For Peter Fuller, nothing matters more than mountain biking, not even his career.", "B. Artist Peter Fuller takes mountain biking pretty seriously. Here he describes how it all began and what he gets out of it.", "C. In this article, Peter Fuller explains how he became an artist only as a result of his interest in mountain biking.", "D. After discovering mountain biking late in life, Peter Fuller gave up art for a while to concentrate on getting as good as possible."], answer: "B" }
            ]
        },

        // --- PART 2: Mother's Day ---
        {
            id: 1,
            title: "Part 2: Mother's Day Celebration",
            passage: `
                
                <p>Every year, on the second Sunday of May, people show their appreciation for the real-life heroes in their lives - moms - with special treats and <b><u>lavish</u></b> gifts.</p>
                <p>This Mother's Day will be no exception. A National Retail Federation (NRF) survey of 7,818 people revealed that approximately 83 percent of US adults who plan to celebrate the holiday on May 9, 2021, will each spend an average of $220.48. The total, an astounding $28.1 billion, is the highest amount in the survey's 18-year history and easily topples 2020's record spend of $26.7 billion.</p>
                <p>"There is a lot of consumer optimism around Mother's Day this year as more people are getting vaccinated and stimulus checks are being distributed," NRF President and CEO Matthew Shay said. "For many, this is a chance to make up for last year's Mother's Day when we were under lockdown. With safety guidelines at the top of mind, consumers are planning to be with family, making travel plans, and organizing a special brunch or outing. All of these activities will be reflected through their purchasing decisions."</p>
                <p>The organization says that the increase in spending can largely be attributed to consumers aged 25-34, who plan to spend an average of $367.08 - almost $100 more than last year. While cards and flowers are the most popular gifts, they only account for about 3 percent of the $28.1 billion. <b><u>A large chunk</u></b> - about $6 billion - will be spent on fine jewelry, while another $7 billion will go towards memorable outings and electronics. Gift cards, clothing, and personal services, like massages, round up the list of the top choices.</p>
                <p>Mother's Day has now become the third-largest retail holiday after the winter holidays and back-to-school season in the US. However, that was not what Anna Jarvis had in mind when she campaigned for a national holiday to honor moms in 1908. Unfortunately, once President Woodrow Wilson proclaimed the second Sunday in May as Mother's Day on May 9, 1914, retailers seized the opportunity to convince consumers to buy readymade cards and other gifts.</p>
                <p>"A printed card means nothing except that you are too lazy to write to the woman who has done more for you than anyone in the world," Jarvis wrote at one point. "And candy! You take a box to Mother—and then eat most of it yourself. A pretty sentiment." Disillusioned by the turn of events, the activist spent years fighting the trend and even filed lawsuits against the "<b><u>profiteers</u></b>" but to no avail. By the time she died in 1948, Jarvis had disowned the holiday she had fought so hard to create.</p>
                <p>Though making your mom feel special on May 9 is important, even more so is giving her the love and respect she deserves all year round. Be sure to make every day Mother's Day by spending quality time with her and helping out with daily chores, especially during these difficult times when many are juggling additional responsibilities, such as homeschooling.</p>
            `,
            questions: [
                { id: 11, text: "11. According to the passage, what is likely to happen on Mother’s Day of this year?", type: 'mcq', options: ["A. People will do more activities to compensate for the lockdown time.", "B. People will have vaccinated and checked.", "C. They will spend more money on Mothers’ Gifts than last year.", "D. They will buy more gifts than they did."], answer: "C" },
                { id: 12, text: "12. The word ‘<b><u>lavish</u></b>’ in paragraph 1 could be best replaced by", type: 'mcq', options: ["A. rich", "B. moderate", "C. luxury", "D. extravagant"], answer: "D" },
                { id: 13, text: "13. Who are the main consumers on Mother’s Day?", type: 'mcq', options: ["A. optimistic people", "B. people aged from 25 to under 35", "C. young American adults", "D. commercial organizations"], answer: "B" },
                { id: 14, text: "14. The phrase ‘<b><u>a large chunk</u></b>’ in paragraph 3 is closest in meaning to", type: 'mcq', options: ["A. a considerable amount", "B. an enormous number", "C. high funding", "D. a huge budget"], answer: "A" },
                { id: 15, text: "15. When was Mother’s Day first celebrated in the US?", type: 'mcq', options: ["A. 1908", "B. 1914", "C. 1907", "D. 1948"], answer: "B" },
                { id: 16, text: "16. The word ‘<b><u>profiteers</u></b>’ in paragraph 5 refers to which of the following?", type: 'mcq', options: ["A. consumers", "B. activists", "C. commercial retailers", "D. governmental officials"], answer: "C" },
                { id: 17, text: "17. Which of the following is NOT mentioned in the passage?", type: 'mcq', options: ["A. The majority of American adults celebrate Mother’s Day.", "B. The highest spending on Mother’s Day was recorded in the year 2021.", "C. Mother’s Day is the largest retail holiday during the winter holidays.", "D. Cards and flowers are the most received items on Mother’s Day."], answer: "C" },
                { id: 18, text: "18. What is the main idea of the fifth paragraph?", type: 'mcq', options: ["A. Businesses were taking advantage of Mother’s Day.", "B. A hand-written card is more meaningful than a readily made one", "C. Jarvis failed to fight for Mother’s Day.", "D. A mother is the most important woman in the world."], answer: "A" },
                { id: 19, text: "19. What is the attitude of the author in the last paragraph?", type: 'mcq', options: ["A. furiousness", "B. gratitude", "C. sympathy", "D. deserving"], answer: "B" },
                { id: 20, text: "20. Why does the author mention homeschooling?", type: 'mcq', options: ["A. to illustrate the great number of responsibilities that mothers are juggling", "B. to list new responsibilities besides daily chores", "C. to prove that responsibilities occupy mothers' quality time", "D. to confirm that mothers should be loved and respected more"], answer: "A" }
            ]
        },

        // --- PART 3: TV Drama "24" ---
        {
            id: 2,
            title: "Part 3",
            passage: `
                <h3 class="passage-title">Television</h3>
                <p>An American TV network has had an international hit with the drama "24", a thriller known for its suspense and often graphic violence. Over the past year, controversy has surrounded the series because of its portrayal of Muslim terrorists and its frequent scenes of torture. But the content of "24" is not the only thing that would have been unthinkable on prime-time television 20 years ago.</p>
                <p>Its form also represents a major change in modern TV: during <b><u>each</u></b> episode's 44 minutes — a real-time hour, minus 16 minutes for commercials — the show connects the lives of 21 different characters, each with their own personalities and specific relationships with other characters. Nine different story lines (or "threads") are depicted, each involving events and information revealed in previous episodes.</p>
                <p><strong>[A]</strong> For years many people have assumed that popular culture is in a state of decline, rapidly degenerating into "junk culture" with no worthwhile purpose. But an interesting new book challenges that assumption. "Everything Bad Is Good for You: How Today's Popular Culture Is Actually Making Us Smarter," by Steven Johnson, makes a persuasive argument that today's complex TV dramas and other pop culture products give us healthy mental exercise. He calls the use of complex, interwoven plot lines involving multiple characters "multi-threading", and it is a new and growing phenomenon in TV. To keep up with shows like "24", he points out, you must "pay attention, make inferences, track shifting social relationships", and these cognitive challenges are changing our mental development for the better.</p>
                <p><strong>[C]</strong> The most obvious change in the last five years of narrative entertainment is the rise of reality TV. Surely, you might be thinking, watching "Survivor" or "The Bachelor" cannot possibly raise anyone's IQ. "Survivor" is now in its tenth season, and "The Bachelor" is in its seventh. But as Johnson tells us, lately "even the junk has improved." The new reality shows are like games: <b><u>they</u></b> are series of competitive tests, each more challenging than the last, and with rules that must be learned as you play. On "Survivor", for instance, the participants and the audience know the general objective of the game, but each episode brings new challenges that require quick thinking. Success in these games calls for the intellectual labor of finding the weak spots in the rules and in your opponents. This labor is done not just by the stars of the shows, but the viewers at home as well. This is what makes these shows such fun to watch —the human mind enjoys being challenged. As Johnson writes, "There's real pleasure ... in solving puzzles, <b><u>detecting</u></b> patterns or understanding a complex narrative system."</p>
            `,
            questions: [
                { id: 21, text: "21. What is the topic of the passage?", type: 'mcq', options: ["A. The decline of TV today", "B. Benefits of TV today", "C. TV and culture", "D. Why \"24\" became a hit"], answer: "B" },
                { id: 22, text: "22. The following sentence could be added to the passage: <i>“It is not only hour-long dramas that make us smarter.”</i> Where would the sentence best fit?", type: 'mcq', options: ["A. [A]", "B. [B]", "C. [C]", "D. [D]"], answer: "C" },
                { id: 23, text: "23. The word “<b><u>each</u></b>” in paragraph 1 refers to", type: 'mcq', options: ["A. story lines", "B. characters", "C. episodes", "D. personalities"], answer: "C" },
                { id: 24, text: "24. The author begins the passage by discussing “24” in order to", type: 'mcq', options: ["A. prove that TV has become much more violent", "B. show how TV has become more complex", "C. explain why many TV shows nowadays are controversial", "D. argue against its graphic violence and portrayal of terrorists"], answer: "B" },
                { id: 25, text: "25. It can be inferred that the author of the passage", type: 'mcq', options: ["A. agrees with Steven Johnson's views", "B. strongly disagrees with Steven Johnson's views", "C. has no opinion about Steven Johnson's views", "D. agrees with some of Johnson's views but disagrees with others"], answer: "A" },
                { id: 26, text: "26. According to the passage, Johnson's book argues all following EXCEPT that", type: 'mcq', options: ["A. popular culture is not in decline", "B. many TV shows involve cognitive challenges", "C. people enjoy the effort of understanding complex shows", "D. hour-long dramas bring the greatest benefits"], answer: "D" },
                { id: 27, text: "27. “Multi-threading” in TV is a new type of", type: 'mcq', options: ["A. form", "B. content", "C. series", "D. character"], answer: "A" },
                { id: 28, text: "28. The author mentions “junk culture” in paragraph 2 in order to", type: 'mcq', options: ["A. emphasize how worthless most TV shows are", "B. contrast a common view of TV with the one he presents in the passage", "C. explain why TV viewing is in decline in the United States", "D. argue against the view that popular culture can be worthwhile"], answer: "B" },
                { id: 29, text: "29. The word “<b><u>they</u></b>” in paragraph 3 refers to", type: 'mcq', options: ["A. junk", "B. shows", "C. games", "D. \"Joe Millionaire\" and \"The Bachelor\""], answer: "B" },
                { id: 30, text: "30. The word “<b><u>detecting</u></b>” in paragraph 3 is closest in meaning to", type: 'mcq', options: ["A. making", "B. admiring", "C. remembering", "D. finding"], answer: "D" }
            ]
        },

        // --- PART 4: Plastic in Rivers ---
        {
            id: 3,
            title: "Part 4: Plastic in Rivers",
            passage: `
               
                <p>Humans have used rivers since the dawn of civilization to carry away their waste. Yet as the plastic trash issue exploded in the last decade, most of the research focused on plastic in the oceans. Analysis of rivers and other freshwater systems has <b><u>lagged behind</u></b>. For example, the first full-scale assessment of plastic waste in India’s Ganges River, conducted by the National Geographic Society, concluded just 18 months ago. A similar analysis of the Mississippi River began last month after 100 mayors of cities along the river corridor joined together to sponsor <b><u>it</u></b> as a first step toward reducing plastic waste. Japan is conducting a survey to track plastic in both the Ganges and Mekong Rivers.</p>
                
                <p>A new research was based on new modeling and conducted by several of the same scientists involved in both 2017 river studies. They say the data available four years ago was limited, and led to a heavy focus on the size of river basins and population density. In all, the scientists analyzed plastic waste in 1,656 rivers for the new study. The new modeling takes into account activity in those river basins, such as the proximity of rivers to coastlines, as well as the effects of rainfall, wind currents, and terrain, including slope, that ease the movement of plastic into waterways. Plastic flows more easily into rivers from paved urban areas, for example, than it does in forests, and travels farther in rainy climates than dry ones.</p>
                
                <p>The researchers also took into account the proximity of landfills and dump sites to river banks, and concluded that those within six miles (10 kilometers) of rivers are likely to spill into them. “One big difference from a few years ago is we don’t consider rivers mere conveyor belts of plastics,” says Lourens J.J. Meijer, the study’s lead author. “If you put plastic into the river hundreds of kilometers from the mouth, it doesn’t mean that plastic will end up in the ocean.” The farther plastic waste has to travel along a river, the less likely it will actually reach the seas. On the Seine River in France, for example, plastic water bottles with labels dating to the 1970s have beached themselves along the riverbank.</p>
                
                <p>One of the surprises, Meijer says, is that small rivers on tropical islands carry so much plastic waste, such as in the Philippines, Indonesia, and the Dominican Republic. Likewise, rivers in Malaysia and Central America, which are fairly short, also <b><u>disgorge</u></b> heavy concentrations of plastic waste. “Not always the usual suspects like the Ganges or Yangtze,” Meijer says.</p>
                
                <p>Another finding is how plastic flows into the oceans differ by climate. In tropical regions, rivers disgorge plastic into the seas continuously, while rivers in temperate regions can flush most plastic in a single month, usually August in the rainy season, or single events, such as flash floods.</p>
                
                <p>One storyline from the 2017 studies remains constant: Most of the rivers that transport plastic to the seas are in Asia. Of the first 50 rivers on the new list, 44 are in Asia, a reflection, the authors say, of population density. “Asia and Southeast Asia are the hot spots, but that could change,” says Laurent Lebreton, a co-author. “I am a bit concerned for Africa for the decades to come. The population is growing, it is really young, and the economy is getting better so people will buy more stuff.</p>
            `,
            questions: [
                { id: 31, text: "31. The phrase ‘<b><u>lagged behind</u></b>’ in paragraph 1 is closest in meaning to", type: 'mcq', options: ["A. gone behind", "B. gone more slowly", "C. exploded behind", "D. exploded more slowly"], answer: "B" },
                { id: 32, text: "32. The word ‘<b><u>it</u></b>’ in paragraph 1 refers to", type: 'mcq', options: ["A. plastic waste", "B. analysis", "C. river", "D. corridor"], answer: "B" },
                { id: 33, text: "33. According to Lourens J. J. Meijer, which of the following makes the new research very different from the 2017 studies?", type: 'mcq', options: ["A. Scientists’ opinion about the effects of available data", "B. The number of rivers scientists analyzed", "C. Scientists’ opinion about the role of rivers in moving plastics", "D. Scientists’ opinion about the effects of river basins and population density"], answer: "C" },
                { id: 34, text: "34. Which of the following is likely to affect whether plastic waste will end up in the oceans or not?", type: 'mcq', options: ["A. The climate", "B. The width of rivers", "C. The length of rivers", "D. The distance it has to travel"], answer: "D" },
                { id: 35, text: "35. What is the writer’s purpose when mentioning ‘On the Seine River in France...’ in paragraph 4?", type: 'mcq', options: ["A. to explain how plastic bottles have beached themselves along the riverbank", "B. to show that most of plastic bottles will beach themselves along the riverbank", "C. to illustrate that not all plastic waste will end up in the seas", "D. to prove that plastic bottles on the Seine River have existed since the 1970s"], answer: "C" },
                { id: 36, text: "36. Which of the following words can best replace the word ‘<b><u>disgorge</u></b>’ in paragraph 4?", type: 'mcq', options: ["A. transport", "B. travel", "C. reach", "D. end up"], answer: "A" },
                { id: 37, text: "37. According to the new research, most of the plastic waste is carried by", type: 'mcq', options: ["A. small rivers that flow through densely populated areas", "B. short rivers in Malaysia and Central America", "C. small rivers on tropical islands", "D. rivers that are both small and short"], answer: "D" },
                { id: 38, text: "38. What does Meijer mean by saying, ‘Not always the usual suspects like the Ganges or Yangtze’ in paragraph 5?", type: 'mcq', options: ["A. The Ganges and Yangtze carry so much plastic waste.", "B. The Ganges and Yangtze do not carry so much plastic waste.", "C. The Ganges and Yangtze are not suspects for carrying so much plastic waste.", "D. The Ganges and Yangtze are not on tropical islands or in Central America."], answer: "A" },
                { id: 39, text: "39. Which of the following can be inferred from Laurent Lebreton’s words in the last paragraph?", type: 'mcq', options: ["A. The population in Africa is growing faster than Asia and Southeast Asia.", "B. Africans will buy more stuff than Asia and Southeast Asia.", "C. Africa is likely to be another plastic waste hot spot.", "D. Africa could change Asia and Southeast Asia."], answer: "C" },
                { id: 40, text: "40. Which of the following can NOT be drawn from this passage?", type: 'mcq', options: ["A. Plastic is carried to the oceans by the majority of rivers in Asia and Southeast Asia.", "B. Plastic gets to the oceans through over 1,000 rivers.", "C. Most of the rivers are in areas of population density.", "D. Most of the plastic waste is not carried by the largest rivers"], answer: "D" }
            ]
        }
    ];

    let currentPassageIndex = 0;
    let userAnswers = {}; 

    function renderInterface() {
        const data = testData[currentPassageIndex];
        const tabs = document.querySelectorAll('.tab-btn');
        if (tabs.length > 0) {
            tabs.forEach((btn, idx) => {
                if (idx === currentPassageIndex) btn.classList.add('active');
                else btn.classList.remove('active');
            });
        }

        const passageDiv = document.getElementById('passage-content');
        passageDiv.innerHTML = data.passage;

        const questionArea = document.getElementById('question-area');
        questionArea.innerHTML = ''; 

        data.questions.forEach((q) => {
            let html = `<div class="question-item" id="q-${q.id}">
                <div class="question-text">${q.text}</div>
                <div class="options-list">`;

            q.options.forEach((opt, idx) => {
                const val = ["A", "B", "C", "D"][idx];
                const isSelected = userAnswers[q.id] === val ? 'selected' : '';
                html += `<div class="option ${isSelected}" onclick="selectAnswer(${q.id}, '${val}')">${opt}</div>`;
            });

            html += `</div></div>`;
            questionArea.innerHTML += html;
        });

        // Chỉ hiện nút nộp bài ở Part 4 (index = 3)
        const submitBtn = document.getElementById('submit-btn');
        if (submitBtn) {
            if (currentPassageIndex === 3) {
                submitBtn.classList.remove('hidden');
            } else {
                submitBtn.classList.add('hidden');
            }
        }
    }

    window.switchPassage = (index) => {
        if (index < testData.length) {
            currentPassageIndex = index;
            renderInterface();
        }
    };

    window.selectAnswer = (qId, val) => {
        userAnswers[qId] = val;
        renderInterface(); 
    };

    // Đồng hồ 60 phút
    let totalSeconds = 60 * 60; 
    const timerDisplay = document.getElementById('timer-display');
    
    function updateTimerDisplay() {
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        if (timerDisplay) timerDisplay.textContent = `${m}:${s}`;
    }
    updateTimerDisplay();

    const timerInterval = setInterval(() => {
        if(totalSeconds <= 0) {
            clearInterval(timerInterval);
            alert("Time's up!");
            return;
        }
        totalSeconds--;
        updateTimerDisplay();
    }, 1000);

    // Nộp bài
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (!confirm("Are you sure you want to submit?")) return;

            let score = 0;
            let totalQuestions = 0;

            testData.forEach(part => {
                part.questions.forEach(q => {
                    totalQuestions++;
                    if (userAnswers[q.id] === q.answer) {
                        score++;
                    }
                    
                    // Tô màu đáp án đúng/sai (chỉ trên tab hiện tại)
                    const qDiv = document.getElementById(`q-${q.id}`);
                    if(qDiv) {
                        const options = qDiv.querySelectorAll('.option');
                        options.forEach((optDiv, idx) => {
                            const val = ["A", "B", "C", "D"][idx];
                            optDiv.classList.remove('correct-answer', 'incorrect-answer');
                            if (val === q.answer) optDiv.classList.add('correct-answer');
                            if (userAnswers[q.id] === val && val !== q.answer) optDiv.classList.add('incorrect-answer');
                        });
                    }
                });
            });
            alert(`You scored: ${score} / ${totalQuestions}`);
        });
    }

    renderInterface();
});
