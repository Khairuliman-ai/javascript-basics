// setTimeout() = function in JS that allows you to schedule
//                the execution of a function after an amount of time (ms)
//                times are approximate (varies based on the workload of the JS runtime env)

//                setTimeout(callback, delay);

/*function sayHello(){
    window.alert("Hello");
}

setTimeout(sayHello, 3000);
*/

let timeoutId;

function startTimeout(){

    timeoutId = setTimeout(() => {window.alert("Hello")}, 3000);

}

function clearTimeout1(){

    clearTimeout(timeoutId);

}

