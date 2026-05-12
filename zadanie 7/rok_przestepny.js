let year = prompt("Wpisz rok do sprawdzenia");

if( (year%4==0 & year%100!=0) | year%400==0 ){
    document.write(`Rok ${year} jest przestepny`);
}
else{
    document.write(`Rok ${year} nie jest przestepny`)
}