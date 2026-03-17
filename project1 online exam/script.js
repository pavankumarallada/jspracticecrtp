const correctAnswers=["A","A","A","A","A"];

const form = document.querySelector('.quiz-form');
const result = document.querySelector('.result');
const reloadBtn = document.querySelector('.reload');
const questions = document.querySelectorAll('.question');



form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission behavior 
    //console.log('Form submitted');

    const userAnswers = [
        form.q1.value,
        form.q2.value,
        form.q3.value,
        form.q4.value,
        form.q5.value
    ];
      //console.log(userAnswers);
    /*
    userAnswers.forEach((answer, index) => {
        if(answer === correctAnswers[index]){
            console.log(`Question ${index + 1}: Correct`);
        } else {
            console.log(`Question ${index + 1}: Incorrect`);
        }
    });
    */

    let score = 0;
    userAnswers.forEach((answer, index) => {
        if(answer === correctAnswers[index]){
            score += 1; // Each correct answer is worth 1 point
            questions[index].classList.add('correct');
        } else {
            questions[index].classList.add('wrong');
            }
    });
    console.log(`Your score is: ${score}/5`);
    result.classList.remove('hide');
    scrollTo(0,0);
    result.querySelector('p').textContent = `You scored ${score}/5!`;

    reloadBtn.addEventListener('click', function() {
        location.reload(); // Reload the page to reset the quiz
    });

});