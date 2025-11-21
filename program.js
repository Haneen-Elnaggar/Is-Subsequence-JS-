var isSubsequence = function(s, t) {
    var i=0;
    var j=0;
    while(i<s.length && j < t.length){
        if(s[i] === t[j]) {
            ++i;
            ++j;
        }
        else{
            ++j
        }
    }
    if(i>= s.length) return true
    return false
};
