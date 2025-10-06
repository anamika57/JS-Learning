function scoreLogic(score) {

  if (score >= 90) console.log("Excellent");
  else if (score >= 80 && score <= 89) console.log("Very Good");

  else if (score >= 65 && score <= 79) console.log("Good");
  else if (score >= 50 && score < 65) console.log("Average");

  else if (score < 50 && score >= 40) console.log("Improvement");

  else  console.log("Fail");
}

scoreLogic(90);console.log(Boolean(null));