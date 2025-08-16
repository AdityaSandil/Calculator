let runningTotal=0
let buffer='0'
let previousoperator

const screen=document.querySelector(".screen")

function buttonclick(value){
    if(isNaN(value)){
        handleSymbol(value)
    }else{
        handleNumber(value)
    }
    screen.innerText=buffer
}

function handleSymbol(symbole){
    switch(symbole){
        case 'c':
            buffer=0
            runningTotal=0
            break
        case '=':
            if(previousoperator === null){
                return
            }
            flushoperation(parseInt(buffer))
            previousoperator=null
            buffer=runningTotal
            runningTotal=0
            break
        case '←':
                if(buffer.length === 1){
                    buffer = '0'
                }else{
                    buffer = buffer.substring(0,buffer.length - 1)

                }
             break
        case '+':
        case '−':
        case '×':
        case '÷':
            handleMath(symbole)
            break
    }
}

function handleMath(symbole){
    if(buffer === '0'){
        return
    }

    const intbuffer=parseInt(buffer)

    if(runningTotal === 0){
        runningTotal=intbuffer
    }else{
        flushoperation(intbuffer)
    }
    previousoperator=symbole
    buffer='0'
}

function flushoperation(intbuffer){
    if(previousoperator === '+'){
        runningTotal += intbuffer
    }else if(previousoperator === '−'){
        runningTotal-=intbuffer
    }
    else if(previousoperator === '×'){
        runningTotal*=intbuffer
    }
    else if(previousoperator === '÷'){
        runningTotal/=intbuffer
    }
}

function handleNumber(numberstring){
    if(buffer === '0'){
        buffer = numberstring
    }else{
        buffer+=numberstring
    }
}

function init(){
    document.querySelector('.calc-buttons').addEventListener('click',function(event){
        buttonclick(event.target.innerText)
    })
}

init()