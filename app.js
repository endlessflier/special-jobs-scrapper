function processUsers(users) {
    let result = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].active === true) {
        result.push({
          name: users[i].name,
          age: users[i].age
        });
      }
    }
    return result;
  }