const findTheOldest = function(people) {
    const finalOldest = people.reduce((currentOldest, currentPerson) => {

        if (currentPerson.yearOfDeath === undefined || 
            currentOldest.yearOfDeath === undefined) {
        
                if (currentPerson.yearOfBirth < currentOldest.yearOfBirth) {
                    return currentPerson; 
                }

        } else {
            const personAge = 
                currentPerson.yearOfDeath - currentPerson.yearOfBirth;

            const oldestAge = 
                currentOldest.yearOfDeath - currentOldest.yearOfBirth;

            if (personAge > oldestAge) return currentPerson;
        }
        return currentOldest;
    });
    return finalOldest;
};


// Do not edit below this line
module.exports = findTheOldest;
