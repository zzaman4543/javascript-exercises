const fibonacci = function(memberPosition) {
    let sequence = [1, 1];
    let newMemberValue;

    memberPosition = Number(memberPosition);

    if (memberPosition < 0) {
        return "OOPS";
    } else if(memberPosition === 0) {
        return 0;
    } else if (memberPosition > 2) {
        for (let i = 1; i < memberPosition - 1; i++) {
            newMemberValue = sequence[i] + sequence[i - 1];
            sequence[i + 1] = newMemberValue;
        }
    }

    return sequence[memberPosition - 1];
};

// Do not edit below this line
module.exports = fibonacci;
