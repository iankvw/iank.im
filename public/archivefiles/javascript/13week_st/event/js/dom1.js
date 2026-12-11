/*
- '*'     document.write('*');
- 개행    document.write('<br>');
- space   document.write('&nbsp');
- 가로선   document.write('<hr>');
*/
//1
document.write('&nbsp');
document.write('&nbsp');
document.write('&nbsp');
document.write('&nbsp');
document.write('*');
document.write('<br>');
//2
document.write('^');
document.write('^');
document.write('^');
document.write('^');
document.write('*');
document.write('<br>');
document.write('^');
document.write('^');
document.write('^');
document.write('*');
document.write('*');
document.write('<br>');
document.write('^');
document.write('^');
document.write('*');
document.write('*');
document.write('*');
document.write('<br>');
document.write('^');
document.write('*');
document.write('*');
document.write('*');
document.write('*');
document.write('<br>');
document.write('*');
document.write('*');
document.write('*');
document.write('*');
document.write('*');
document.write('<br>');
//3
for(let i=0;i<5;i++){
    for (let j=4;j>i;j--){
        document.write('^');
    }
    document.write('<br>');
}
//4
for(let i=0;i<5;i++){
    for (let j=4;j>i;j--){
        document.write('^');
    }
    document.write('*');
    document.write('<br>');
}
//5
for(let i=0;i<5;i++){
    for (let j=4;j>i;j--){
        document.write('^');
    }
    for(let k=0;k<i+1;k++){
    document.write('*');
}
    document.write('<br>');
}
//6
for(let i=0;i<5;i++){
    for (let j=4;j>i;j--){
        document.write('&nbsp');
    }
    for(let k=0;k<i+1;k++){
    document.write('*');
}
    document.write('<br>');
}

