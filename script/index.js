const createElements= (arr)=>{
    const htmlElements=arr.map((el)=> `<span class="btn">${el}</span>`)
    return(htmlElements.join(" "));
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const spierManagement=(status)=>{
    if(status===true){
        document.getElementById("spiner-container").classList.remove('hidden')
        document.getElementById("word-container").classList.add('hidden')
    }else{
        document.getElementById("spiner-container").classList.add('hidden')
        document.getElementById("word-container").classList.remove('hidden')
    }

}

const loadLessons=()=>{
    
    const url='https://openapi.programming-hero.com/api/levels/all'
    fetch(url)
    .then(res=>res.json())
    .then(json=>displayLessons(json.data))
}

const removeActive=() =>{
    const lessonBtn=document.querySelectorAll('.lesson-btn')
    // console.log(lessonBtn);
    lessonBtn.forEach(btn => btn.classList.remove('active'));
}

const loadLevelWord=(id)=>{
    spierManagement(true)
    const url=`https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res)=>res.json())
    .then(json=>{
        const clickBtn=document.getElementById(`lesson-btn-${id}`)
        removeActive()

        clickBtn.classList.add("active")
        displayLoadWords(json.data)
    })
    
}



const loadWordDetail = async (id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`
    // fetch(url)
    // .then(res=>res.json())
    // .then(data=>displayDetails(data))
     
    const res= await fetch(url)
    const details=await res.json();
   displayDetails(details.data);
}




const displayDetails=(word)=>{
    const detailContainer=document.getElementById('detail-container')
    detailContainer.innerHTML=`
    
            <div class="border border-gray-100 rounded-2xl space-y-2 p-2">
                <h1 class="text-[30px] font-semibold">${word.word}<span class="font-bangla">(<i
                            class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</span></h1>
                <p class="text-[20px] font-semibold">Meaning</p>
                <p class="font-bangla text-[24px] font-semibold">${word.meaning}</p>
                <p class="text-[20px] font-semibold">Example</p>
                <p class="text-[20px] ">${word.sentence}</p>
                <p class="font-bangla text-[20px] font-semibold">সমার্থক শব্দ গুলো</p>
                <div class="space-x-4">${createElements(word.synonyms)}</div>
            </div>
            <button class="btn bg-primary text-[20px] text-white font-medium mt-3">Complete Learning</button>
        
    `;
    console.log(word);
    document.getElementById('my_modal_5').showModal()


}





const displayLoadWords=(words)=>{
    const wordContainer=document.getElementById('word-container')
    wordContainer.innerHTML=``;

    if(words.length===0){
        wordContainer.innerHTML=`
         <div class="col-span-3 ">
            <div class="bg-[#F8F8F8] p-10 space-y-6 ">
                <div class="flex justify-center">
                    <img src="./english-janala-resources/assets/alert-error.png" alt="">

                </div> 
                <p class="font-bangla text-[#79716B] text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <p class="font-bangla text-[34px] font-medium text-center">নেক্সট Lesson এ যান</p>
            </div>
        </div>
        `
        spierManagement(false)
        return;
    }
    

    words.forEach(word => {
        const div=document.createElement('div')
        div.innerHTML=`

         <div class="card w-full h-full bg-base-100 card-xl shadow-sm ">
            <div class="card-body">
                <h2 class="text-center text-[32px] font-bold">${word.word ? word.word: "শব্দ পাওয়া যাইনি"}</h2>
                <p class="text-center text-[20px] font-medium">Meaning /Pronunciation</p>
                <p class="text-center font-bangla text-[32px] font-semibold">"<span>${word.meaning ? word.meaning : "অর্থ পাওয়া যাইনি"}</span> / <span>${word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যাইনি"}</span>"</p>
                
            </div>
            <div class="flex justify-between mb-4 pr-10 pl-10">
                <div class="">
                    <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1a90ff36] hover:bg-[#1a90ffbd]"><i class="fa-solid fa-circle-info"></i></button>
                </div>
                <div class="">
                    <button onClick="pronounceWord('${word.word}')" class="btn bg-[#1a90ff36] hover:bg-[#1a90ffbd]"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        </div>
        `
        wordContainer.appendChild(div)
    });
    
    spierManagement(false)
    
}



const displayLessons=(lessons)=>{
    const levelContainer=document.getElementById('level-container')
    levelContainer.innerHTML='';
    

    lessons.forEach(lesson => {
        const btnDiv=document.createElement('div')
        btnDiv.innerHTML=`
        <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
                <i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}
            </button>
        
        
        `

        console.log(lesson);

        levelContainer.appendChild(btnDiv)


        
    });

}

loadLessons()


document.getElementById('btn-search').addEventListener('click',()=>{
    removeActive()
    const input=document.getElementById('input-search')
    const searchValue=input.value.trim().toLowerCase();
    console.log(searchValue);

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res=>res.json())
    .then(data=>{
        const allWords=data.data
        const filterWords=allWords.filter(word=>word.word.toLowerCase().includes(searchValue));
        displayLoadWords(filterWords)
    })
})