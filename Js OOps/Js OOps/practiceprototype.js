function Animal() {

Animal.prototype.speak = function() {
    return 'Animal Speaking';
};
}

let giraffe = new Animal();
result = giraffe.speak()

console.log(result); // ✅ Animal Speaking
