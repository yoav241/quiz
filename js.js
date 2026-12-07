let contents = [
    //חידות הגיון
    [
       "במרוץ עקפת את מי שנמצא במקום השני. באיזה מקום אתה עכשיו?",
       "לאבא של דני יש שלושה ילדים: יוסי, רוני ו...? ",
       "מה שייך לך, אבל אנשים אחרים משתמשים בו יותר ממך?",
       "יש 5 נרות דולקים. כיבית 2. כמה נרות נשארו?",
       "שני אבות ושני בנים יצאו לטיול. כל אחד אכל תפוח, אבל נאכלו רק 3 תפוחים. איך זה אפשרי?"
    ],
    // חידות מתמטיקה
    [
       "מספר דו־ספרתי. סכום הספרות שלו הוא 9. אם הופכים את הספרות, המספר גדל ב־27. מה המספר?",
        "יש לי 100 שקלים. קניתי מוצר ב־20% הנחה ושילמתי 80 שקלים. מה היה המחיר המקורי?",
        "שלושה מספרים עוקבים שסכומם 72. מהם?",
        "אם x+y=10 ו־xy=21, כמה שווה x²+y²?",
        "שעון מראה 3:15. מהי הזווית בין מחוג השעות למחוג הדקות?",
        "בחדר יש 10 אנשים. כל אחד לוחץ יד לכל אחד מהאחרים פעם אחת. כמה לחיצות ידיים יהיו?",
        "מה המספר הבא בסדרה: 2, 6, 12, 20, 30, ?",
        "יש מספר שאם מכפילים אותו בעצמו ומוסיפים לו את עצמו, מקבלים 72. מהו המספר?",
        "אב ובנו בני 36 ביחד. האב מבוגר מבנו ב־30 שנה. בני כמה הם?",
        "כמה מספרים שלמים בין 1 ל־100 מתחלקים גם ב־3 וגם ב־5?"
    ],
    // טריוויה
    [
        "מהו האוקיינוס הגדול ביותר בעולם?",
        "כמה לבבות יש לתמנון?",
        "מהי המדינה הגדולה ביותר בעולם בשטח?",
        "איזה כוכב לכת מכונה הכוכב האדום?"
    ],
    // חידות מילים
    [
        "איזו מילה בעברית נקראת אותו דבר משני הכיוונים?",
        "מה אפשר לשבור בלי לגעת בו?",
        "איזו מילה מתחילה באות מ׳ ומסתיימת באות מ׳ ויש בה מים?",
        "מה נמצא בסוף המילה עולם?"
    ],
    // חידה יומית
    [
        "מחוץ לחדר יש שלושה מתגים. בתוך החדר יש נורה אחת. רק מתג אחד מדליק אותה. מותר לך לשחק עם המתגים כרצונך, אבל להיכנס לחדר רק פעם אחת. איך תדע איזה מתג מדליק את הנורה?"
    ]
];

function changemainday(){
document.getElementById("puzzle").innerHTML = 
contents[4].map(puzzle => `<div class="logic">${puzzle}<br><input class="answer" type="text"placeholder="תשובה"><br><input onclick="check(this)" class="submit" type="submit"><br></div>`).join("");
}
function changemainlogic(){
document.getElementById("puzzle").innerHTML = 
contents[0].map(puzzle => `<div class="logic">${puzzle}<br><input class="answer" type="text"placeholder="תשובה"><br><input onclick="check(this)" class="submit" type="submit"><br></div>`).join("");
}
function changemainmath(){
document.getElementById("puzzle").innerHTML =   
contents[1].map(puzzle => `<div class="logic">${puzzle}<br><input class="answer" type="text"placeholder="תשובה"><br><input onclick="check(this)" class="submit" type="submit"><br></div>`).join("");
}
function changemaintrivia(){
document.getElementById("puzzle").innerHTML =  
contents[2].map(puzzle => `<div class="logic">${puzzle}<br><input class="answer" type="text"placeholder="תשובה"><br><input onclick="check(this)" class="submit" type="submit"><br></div>`).join(""); 
}
function changemainwords(){
document.getElementById("puzzle").innerHTML = 
contents[3].map(puzzle => `<div class="logic">${puzzle}<br><input class="answer" type="text"placeholder="תשובה"><br><input onclick="check(this)" class="submit" type="submit"><br></div>`).join("");
}
function check(btn){
    btn.parentElement.querySelector(".answer").value = "";
}
