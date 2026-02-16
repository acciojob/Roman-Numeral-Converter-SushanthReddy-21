function convertToRoman(num) {
  const obj = {
    0:['M',1000],
    1:['D',500],
    2:['C',100],
    3:['L',50],
    4:['X',10],
    5:['V',5],
    6:['I',1]
  };

  let roman = "";
  const subtractive = {1000:['',0],500:['CM',400],100:['XC',90],50:['XL',40],10:['IX',9],5:['IV',4],1:['',0]};

  for (let i = 0; i < 7; i++) {
    let [sym,val] = obj[i];
    if (subtractive[val][1] && num >= subtractive[val][1]) {
      roman += subtractive[val][0];
      num -= subtractive[val][1];
    }
    while (num >= val) {
      roman += sym;
      num -= val;
    }
  }

  return roman;
}

module.exports = convertToRoman;