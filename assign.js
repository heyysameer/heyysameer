 includes()

function usernameExists(username, users) {
  return users.includes(username);
}

 implementation (no `includes()`)


function usernameExists(username, users) {
  for (let i = 0; i < users.length; i++) {
    if (users[i] === username) {
      return true;
    }
  }
  return false;
}

function usernameExists(username, users) {
    return users.has(username);
    let users = ["johnDoe", "janeDoe", "socialMediaStar", "newUser"];

    console.log(usernameExists("johnDoe", users)); // true
    console.log(usernameExists("unknownUser", users)); // false
}      

