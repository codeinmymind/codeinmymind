const Fibonacci = [0, 1, 1 ,2, 3, 5, 8, 13, 21, 34, 55];
//Constante de un array hasta la posicion 11 de la Seq.Fibonacci.
let FibonacciDos = Fibonacci.map(n => n * 2);
//Declare una variable y utilice el metodo map para multiplicar cada valor del array por 2
console.log(FibonacciDos);
//Imprima en consola el nuevo array