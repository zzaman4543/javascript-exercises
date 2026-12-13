const palindromes = function (string) {
    const lowercaseString = string.toString().toLowerCase();
    const characters = lowercaseString.split("");

    const alphanumericOnly = characters.filter(character => {
        return /[^\W_]/.test(character);
    });

    const midpoint = Math.round((alphanumericOnly.length / 2));
    let isPalindrome = true;

    for (let i = 0; i < midpoint; i++) {

        if (alphanumericOnly.at(i) === alphanumericOnly.at(-(i + 1))) {
            continue;
        }

        isPalindrome = false;
        break;
    }

    return isPalindrome;
};

// Do not edit below this line
module.exports = palindromes;
