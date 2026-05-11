function rot13(str) {
   return str.replace(/[A-Z]/g, char => {
    return String.fromCharCode(((char.charCodeAt(0) - 65 + 13) % 26) + 65);
  });
}

console.log(rot13("SERR PBQR PNZC"));
console.log(rot13("GUR DHVPX OEBJA SBK WHZCF BIRE GUR YNML QBT."));
