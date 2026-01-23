//correct way to ask a name or whevever information//

const nombre = prompt ("Please type your name");
const age = Number(prompt("please type your age"));

//validation about the information//
if (isNaN(age)){ //aqui primero validamos que sea una numero
    alert("Error: please it's necesary to type a really name with numbers ");
}else if (age < 18) {
    alert(`hello ${nombre} Sigue aprendiendo y disfrutando del código`)
}else {
    alert(`hello ${nombre} ¡Prepárate para grandes oportunidades en el mundo de la programación!"`)
}



