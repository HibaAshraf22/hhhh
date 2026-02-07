var isStop = true;
var seconds = 0;
var minutes = 0;
var hours = 0;

function start()
{
    if(isStop == true)
    {
        isStop = false;
        timer();
    }
}

function timer()
{
    if(isStop == false)
    {
        seconds = parseInt(seconds);
        minutes = parseInt(minutes);
        hours = parseInt(hours);
        seconds++;
        if(seconds==60)
        {
            seconds = 0;
            minutes++;
        }

        if(minutes==60)
        {
            minutes = 0;
            hours++;
        }

        if(seconds<10)
        {
            seconds = "0" + seconds;
        }

        if(minutes<10)
        {
            minutes = "0" + minutes;
        }

        if(hours<10)
        {
            hours = "0" + hours;
        }

        stopwatch.innerHTML = hours + " : " + minutes + " : " + seconds;
        setTimeout("timer()",1000);
    }
}

function stop()
{
    isStop = true;
}


function reset()
{
    isStop = true;
    seconds = 0;
    minutes = 0;
    hours = 0;

    stopwatch.innerHTML = "00 : 00 : 00";
}