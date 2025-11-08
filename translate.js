let Translate= {
    en:{
        key: "Key Colors",
        inPlace: "Letter is right and In Place",
        notInPlace: "Letter is Right But Not In Place",
        no: "Letter is Wrong",
        hint: "Hints",
        check: "Check Word"
    },
    ar:{
        key: "مفتاح الالوان",
        inPlace: "الحرف صحيح وفي مكانه",
        notInPlace: "الحرف صحيح لكن مش في مكانه",
        no: "الحرف غلط",
        hint: "مساعدات",
        check: "تحقق من الجمله"
    }
}

let change = document.querySelector(".change")
let key = document.querySelector(".key-colors h2")
let inPlace = document.querySelector(".key-color .inPlace")
let notInPlace = document.querySelector(".key-color .notInplace")
let no = document.querySelector(".key-color .no")
let hint = document.querySelector(".hint")
let check = document.querySelector(".check")

change.addEventListener("click", (e) => { 
    if(document.querySelector('html').lang === 'ar'){
        document.querySelector('html').lang = 'en'
        document.querySelector('html').dir = 'ltr'
    }
    else{
        document.querySelector('html').lang = 'ar'
        document.querySelector('html').dir = 'rtl'
    }
    let lang = document.querySelector('html').lang
    window.localStorage.lang = document.querySelector('html').lang
    window.localStorage.dir = document.querySelector('html').dir
    window.location.reload()
    key.innerHTML = (Translate[lang]['key']);
    inPlace.nextElementSibling.innerHTML = (Translate[lang]["inPlace"]);
    notInPlace.nextElementSibling.innerHTML = (Translate[lang]["notInPlace"]);
    no.nextElementSibling.innerHTML = (Translate[lang]["no"]);
    hint.innerHTML = (Translate[lang]["hint"]);
    check.innerHTML = (Translate[lang]["check"]);
});
