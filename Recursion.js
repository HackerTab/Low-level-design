
//Leap Year
function isLeapYear(year){
    if(year % 4 === 0 && year % 100 !== 0 || year % 400 === 0){
        return true;
    }
    else{
        return false;
    }
}

//Ticket Price
function ticketPrice(age){
    let price = 0;
    switch(true){
        case (age <= 12): price = 10; break;
        case (age <= 17 && age > 12): price = 15; break;
        case (age >= 18): price = 20; break;
    }
    return price+"$";
}



//Recursion fibonacci
function fibonacci(n){
    if (n == 0){
        return 0;
    }
    if (n == 1){
        return 1;
    }
    if (n > 1){
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}


//Recursion palindrome checker
function isPalindrome(str){
    str = str.toLowerCase();
    if (str.length <= 1){
        return true;
    }
    else if (str[0] !== str[str.length - 1]){
        return false;
    }
    else{
        return isPalindrome(str.slice(1, str.length - 1));
    }
}