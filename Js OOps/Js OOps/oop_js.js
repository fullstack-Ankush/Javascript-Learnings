class Game {
    constructor(genre,gametype){
        this.Genre = genre
        this.Gametype = gametype
    }

    start(){
        return `$your genre is ${this.Genre} and your Gametype is ${this.Gametype}`
    }


}

let Silksong = new Game('MetroidVenia','Client-side')

console.log(Silksong.start())