const lessons=[
 "Introduction to C",
 "Syntax & statements",
 "Output & comments",
 "Variables & format specifiers",
 "Data types & conversion",
 "Constants & operators",
 "Booleans",
 "Conditions",
 "Loops",
 "Arrays",
 "Array loops & multidimensional arrays",
 "Strings",
 "Pointers & review"
];
const islands=[
 "The Verdant Maze",
 "The Ashen Caverns",
 "The Bloodmoor",
 "The Shadow Realm"
];
const slides=[
 [
  "0:00",
  "25% thesis review",
  "EduQuest",
  "Learn C one turn at a time.",
  "Thanadon jaimuang · KMUTNB",
  "academy",
  "Start presentation|next,Review form|rubric",
  "Good morning. My name is Thanadon jaimuang. I made EduQuest for beginners who want to practise C. Today I will follow one question from a C lesson to a battle and then to a saved mistake."
 ],
 [
  "0:25",
  "Game preview",
  "EduQuest in action",
  "Four regions · Three classes · Boss battles",
  "Full trailer · 2 min 11 sec",
  "preview",
  "Play trailer|play",
  "Watch for the question before the player attacks."
 ],
 [
  "1:45",
  "1.1  /  C basics",
  "Where does printf come from?",
  "The <strong>W3Schools</strong> example includes &lt;stdio.h&gt;. This header declares printf.",
  "C Syntax · Chapter 2, section 2.1 · Source [5]",
  "w3",
  "See the example|w3,Open W3Schools|web,Excel row 13|row",
  "Here is the C Syntax lesson from W3Schools. Look at the first line. It includes stdio.h. The program starts in main and calls printf to show a message. What does the first line do? I used it to make a question for the first region. The source is in Chapter Two."
 ],
 [
  "2:23",
  "1.2  /  Scope 5.1",
  "4 regions, 12 lessons for review",
  "<strong>176 questions</strong> · Rows 7–182.",
  "For this review, we split arrays into two lessons. Pointers stay in the appendix.",
  "worlds",
  "",
  "My review covers four regions with three lessons each. The original game includes pointers, but the review form ends with strings. For this review, I split the array questions into two groups. Ten cover basic arrays. Six cover loops and grids. All sixteen string questions stay together. The Excel map shows where each group came from. The appendix keeps the extra questions on pointers."
 ],
 [
  "3:10",
  "2.1  /  Scope 5.2–5.5",
  "Who is the game for?",
  "<strong>One beginner</strong> plays in a web browser. They choose a character, a class and a region.",
  "Local saves only. A C expert still needs to check the material.",
  "class",
  "Project scope|r-03,Tools and limits|tools,Characters|00-characters",
  "The game is for one beginner at a time. The player picks a character, a class and a region. I used JavaScript for the rules, React for the screens and Vite to build the game. The review covers reading code and choosing answers. It leaves out code editing and compiling. The browser saves progress on this device."
 ],
 [
  "3:50",
  "3.1  /  Navigation",
  "From the gate to Stage 1",
  "At the <strong>Semester Gate</strong>, choose The Verdant Maze. Pick a place on the island to see its goal.",
  "Academy → Semester Gate → The Verdant Maze → Pilgrim Gate",
  "route",
  "Semester Gate|gate,See each step|flow,Stage 1|route",
  "After I chose my class, I went to the Academy and opened the Semester Gate. I chose The Verdant Maze. This is the map of the first region. Each number marks a place. I picked the first stop, Pilgrim Gate. Let us look at the question I saw there."
 ],
 [
  "4:27",
  "2.2  /  Battle example  1 of 3",
  "Which header declares printf?",
  "Choose one of the <strong>three answers</strong>. Then check the same question in Excel.",
  "Stage 1  /  Lesson 1  /  Excel row 13",
  "quiz-printf-before",
  "Try the question|demo,Check row 13|row,Open Excel|xlsx",
  "Which header declares printf? Take five seconds to choose. Now let us check row thirteen in the Questions sheet. It shows the question, three choices and the answer. The game can change the order of the choices. That is why I compare the words. Here are two tests of the same question at Pilgrim Gate."
 ],
 [
  "5:25",
  "3.2  /  Battle example  2 of 3",
  "Full power for a correct answer",
  "<strong>100%</strong> of the player’s power is available for this turn.",
  "The player can choose Fight or Skill after the question.",
  "quiz-printf-commands",
  "See full screen|quiz-printf-commands,Check the key|row,Try again|demo",
  "In the first test, I chose stdio.h. That is the correct header. At the top, damage, healing and blocking are all at full power. At the bottom, I can choose Fight or Skill. What changes if I pick a different answer?"
 ],
 [
  "6:00",
  "3.2  /  Battle example  3 of 3",
  "A wrong answer at Pilgrim Gate",
  "<span class='bad'>×  My choice &nbsp; &lt;math.h&gt;</span><span class='good'>✓  Excel key &nbsp; &lt;stdio.h&gt;</span>",
  "The game explains the answer and saves this question in Bug Memory.",
  "wrong-now",
  "See the hit|wrong-now,Check row 13|row,Compare results|demo",
  "In a separate test, I chose math.h. I lost seven health points in this fight. My health fell from eighty to seventy-three. The message gives the correct answer and explains why. I could still make a move, but damage, healing and blocking fell to half power for this turn. The game also saved my mistake."
 ],
 [
  "6:44",
  "3.3  /  Saving progress",
  "The same turn after a reload",
  "The <strong>player profile</strong> keeps missed questions. The <strong>current run</strong> keeps the battle in progress.",
  "After I reloaded, I still had 73 HP and half power.",
  "reload",
  "View saved turn|reload,Save details|tools",
  "I reloaded the page before the fight ended. I still had seventy-three health points and half power. The game did not take more health away. The browser saved my turn and kept the missed question in my profile. These saves stay on this device."
 ],
 [
  "7:18",
  "2.2 & 3.3  /  Review",
  "Mira remembers my mistake",
  "At the Academy, I opened <strong>Bug Memory</strong> and found the question I missed at Pilgrim Gate.",
  "The answer and the reason match the battle screen.",
  "bug-memory-details",
  "Open review|bug-memory-details,Review list|bug-memory-list,Check row 13|row",
  "After the fight, I went back to the Academy and opened Bug Memory with Mira. Here is the same question about printf. I can check the answer and read the reason again. Compare this with row thirteen. Both name the same header."
 ],
 [
  "7:53",
  "1.1  /  Related work",
  "What did the study find?",
  "<strong>245 students</strong> rated their motivation to learn C before and after using a game. The average score rose in all seven areas.",
  "Keandoungchun et al. (2023) [3] studied a different game. We have no student results for EduQuest.",
  "study",
  "Study · p. 1|study,Full paper|paper,Other sources|sources",
  "Why use a game for practice? In this study, two hundred and forty-five students rated their motivation before and after playing a game. The average score rose in all seven areas. This gave me a reason to try game tasks. It does not tell us whether EduQuest helps students learn. I have not tested it with learners."
 ],
 [
  "8:35",
  "4  /  Thesis progress",
  "Chapter 1 sets the scope",
  "The project covers <strong>four regions</strong> and <strong>12 lessons</strong> for beginners. The last topic is strings.",
  "PDF page 3 · Section 1.3 · Project scope",
  "t-3",
  "Chapter 1|t-2,Compare the form|r-03,Lesson map|mapPDF",
  "Chapter One explains the problem, the goal and the limits of the project. Section one point three lists the lessons for each region. The last three cover basic arrays, loops through arrays and strings. This matches the review plan."
 ],
 [
  "9:04",
  "5  /  Thesis progress",
  "Chapter 2 connects C and games",
  "My <strong>draft</strong> links the C example [5] to a question and shows how other games use learning tasks [2, 3].",
  "PDF pages 5–6 · Chapter 2   /   Page 7 · Sources",
  "t-5",
  "Next page|t-6,References|t-7,Read both chapters|pdf",
  "My draft of Chapter Two connects the reading to the design. Source five shows the C example behind our question. Sources two and three describe games for learning. You can find the full list on page seven of the PDF."
 ],
 [
  "9:34",
  "25%  /  Review summary",
  "One question, two results",
  "<strong>W3Schools → Excel → Bug Memory</strong><br>One question connects the C lesson, the battle and the review.",
  "Next, I will check each topic and ask a C expert to review the questions.",
  "verdant",
  "Review form|rubric,All slides|index,Appendix|appendix",
  "We followed one question from a lesson to a battle and a saved mistake. Next, I will ask a C expert to check the lessons, questions and answers. Thank you. I am ready for your questions."
 ]
];
const cues=["Start with the project goal.", "For the timed talk, open the 1:08 clip. The 2:11 trailer is available for a longer demo.", "Point to the include line, then the call to printf.", "Point to lessons 10\u201312. Keep the Excel map for questions.", "Point to the scope on page 3.", "Point to stop 01 on the island.", "Open Try the question. Wait five seconds. Press Esc, then Check row 13. Close with Esc.", "Point to the power bar and the commands.", "Show the recorded math.h test. Seven HP is the result in this fight.", "Point to 73 HP and half power before returning to the Academy.", "Read the question in Bug Memory and compare it with Excel row 13.", "Point to the abstract. Keep the study results separate from this project.", "Show section 1.3.1.4 and the last three lessons.", "Open References and point to entry 5. Press Esc to return.", "Leave this slide on screen for questions."];
Object.assign(window,{slides,lessons,islands,cues});