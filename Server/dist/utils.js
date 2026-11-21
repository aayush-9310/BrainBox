export function random(len) {
    let options = "fdlkjfssqwertyuasdfgh890";
    let length = options.length;
    let ans = "";
    for (let i = 0; i < len; i++) {
        ans += options[Math.floor((Math.random() * length))]; // math.random() will give you the number b/w 0 and 1
    }
    return ans;
}
//# sourceMappingURL=utils.js.map