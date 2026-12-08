// Q-1 :- Write a Node.js program that accept five numbers from command-line and compute their sum,
// average, smallest and largest number.

var a = process.argv;

var len = a.length;

if (a[len - 1]=='sum'){
    var s = 0;
    for (var i = 2; i < a.length-1;i++){
        s = s+parseInt(a[i]);
    }
    console.log(s);
}
else if (a[len - 1]=='average'){
    var s = 0;
    for (var i = 2; i < a.length-1;i++){
        s = s+parseInt(a[i]);
    }
    console.log(s/(a.length-3));
}
else if (a[len - 1]=='smallest'){
    var small = parseInt(a[2]);
    for (var i = 2; i < a.length-1;i++){
        if (parseInt(a[i]) < small){
            small = parseInt(a[i]);
        }
    }
    console.log(small);
}
else if (a[len - 1]=='largest'){
    var large = parseInt(a[2]);
    for (var i = 2; i < a.length-1;i++){
        if (parseInt(a[i]) > large){
            large = parseInt(a[i]);
        }
    }
    console.log(large);
}
else {
    console.log('Invalid Choice');
}

