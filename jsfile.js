let CurrentPlayer="X";
let board=Array(9).fill(null);
let winnerDeclared=false;
function CheckWinner()
{
    if((board[0]!=null && board[0]==board[1] && board[1]==board[2])||
    (board[3]!=null && board[3]==board[4] && board[4]==board[5])||
    (board[6]!=null && board[6]==board[7] && board[7]==board[8])||
    (board[0]!=null && board[0]==board[3] && board[3]==board[6])||
    (board[1]!=null && board[1]==board[4] && board[4]==board[7])||
    (board[2]!=null && board[2]==board[5] && board[5]==board[8])||
    (board[0]!=null && board[0]==board[4] && board[4]==board[8])||
    (board[2]!=null && board[2]==board[4] && board[4]==board[6]))
    {
        let winner=document.getElementById("winner_message");
        winner.textContent=`${CurrentPlayer} is the WINNER!`;
        winnerDeclared=true;
        return;
    }
    if(!board.some(e=>e===null))
    {
        let winner=document.getElementById("winner_message");
        winner.textContent="DRAW!";
        winnerDeclared=true;
        return;
    }
}

document.getElementById("boxes").addEventListener('click',function(e){
    const box_idx=e.target.id[3];
    let box = e.target.closest(".box");
    if(!box) return;
    if(board[box_idx]==null && winnerDeclared==false)
    {
        e.target.innerText=CurrentPlayer==="X"?"X":"O";
        board[box_idx]=CurrentPlayer==="X"?"X":"O";
        CheckWinner()
        CurrentPlayer=(CurrentPlayer==="X")?"O":"X";
    }
});

document.getElementById("play_again").addEventListener('click',function(e){
    for(let i=0;i<9;i++)
    {
        board[i]=null;
        let el=document.getElementById(`box${i}`);
        el.textContent="";
    }
    winnerDeclared=false;
    let winner=document.getElementById("winner_message");
    winner.textContent="";
    CurrentPlayer="X";
});
