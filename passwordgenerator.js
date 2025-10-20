//RANDOM PASSWORD GENERATOR

function generatePassword(length,includeLowercase,includeUppercase,includeNumbers,includeSymbols){

    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxzy';
    const UppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+'

    let allowedChars = '';
    let password = '';

    allowedChars += includeLowercase ? lowerCaseChars: "";
    allowedChars += includeUppercase ? UppercaseChars: "";
    allowedChars += includeNumbers ? numberChars: "";
    allowedChars += includeSymbols ? symbolChars: "";

    if(length <= 0){
        return '(password length must be at least one)'
    }

    if (allowedChars.length === 0){
        return `(at least one set of characters needs to be selected)`
    }

    for(i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex]
    }


    return password;
}


const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;


const password = generatePassword(passwordLength,
                                  includeLowercase,
                                  includeUppercase,
                                  includeNumbers,
                                  includeSymbols)

console.log(`generated password : ${password}`);