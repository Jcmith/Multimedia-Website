window.onload= function (){
    

    var paper = new Raphael(document.getElementById("svg"), 1300, 500);
    
    var backGround = paper.rect(0,0,1300,500);
    
    backGround.attr({ fill: ""});
    
    var ball = paper.circle(50,50,30);

    ball.attr({ fill: "45-red-yellow"});

    function bounce_drop1() {
        ball.animate({cy:470 , cx: 700}, 500, 'ease-in', bounce_up1)

    }

    function bounce_up1() {
        ball.animate({cy: 50 , cx: 1250}, 500, 'ease-out', bounce_drop2);
    }

    function bounce_drop2() {
        ball.animate({cy:470 , cx: 700}, 500, 'ease-in', bounce_up2)

    }

    function bounce_up2() {
        ball.animate({cy: 50 , cx: 50}, 500, 'ease-out', bounce_drop1);
    }
    bounce_drop1();

    
            
    
    
        
    bounce_drop1();

    
    

    {
        var ball2 = paper.circle(1250,50,30);

    ball2.attr({ fill: "45-green-yellow"});

    function bounce_drop3() {
        ball2.animate({cy:470 , cx: 500}, 500, 'ease-in', bounce_up3)

    }

    function bounce_up3() {
        ball2.animate({cy: 50 , cx: 50}, 500, 'ease-out', bounce_drop4);
    }

    function bounce_drop4() {
        ball2.animate({cy:470 , cx: 500}, 500, 'ease-in', bounce_up4)

    }

    function bounce_up4() {
        ball2.animate({cy: 50 , cx: 1250}, 500, 'ease-out', bounce_drop3);
    }
    
    bounce_drop3();

    
            
    
    
        
    bounce_drop3();

    }

    {
        var ball1 = paper.circle(600,300,40);

    ball1.attr({ fill: "90-white-black", cursor:"pointer" });
    ball1.node.id = "circle";
    ball1.node.onclick = function() {
        alert("You Won!");
    } 

    

    function bounce_drop3() {
        ball1.animate({cy:470, cx: 650}, 500, 'ease-in', bounce_up3)

    }

    function bounce_up3() {
        ball1.animate({cy: 50 , cx: 750}, 1000, 'ease-out', bounce_drop4);
    }

    function bounce_drop4() {
        ball1.animate({cy:470 , cx: 850}, 1000, 'ease-in', bounce_up4)

    }

    function bounce_up4() {
        ball1.animate({cy: 50 , cx: 950}, 600, 'ease-out', bounce_drop5);
    }
    function bounce_drop5() {
        ball1.animate({cy:470 , cx: 1050}, 600, 'ease-in', bounce_up5)

    }

    function bounce_up5() {
        ball1.animate({cy: 50 , cx: 1150}, 600, 'ease-out', bounce_drop6);
    }
    function bounce_drop6() {
        ball1.animate({cy:470 , cx: 1250}, 600, 'ease-in', bounce_up6)

    }

    function bounce_up6() {
        ball1.animate({cy: 50 , cx: 1150}, 600, 'ease-out', bounce_drop7);
    }
    function bounce_drop7() {
        ball1.animate({cy:470 , cx: 1050}, 600, 'ease-in', bounce_up7)

    }

    function bounce_up7() {
        ball1.animate({cy: 50 , cx: 950}, 600, 'ease-out', bounce_drop8);
    }
    function bounce_drop8() {
        ball1.animate({cy:470 , cx: 850}, 600, 'ease-in', bounce_up8)

    }

    function bounce_up8() {
        ball1.animate({cy: 50 , cx: 750}, 600, 'ease-out', bounce_drop9);
    }
    function bounce_drop9() {
        ball1.animate({cy:470 , cx: 650}, 600, 'ease-in', bounce_up9)

    }

    function bounce_up9() {
        ball1.animate({cy: 50 , cx: 550}, 600, 'ease-out', bounce_drop10);
    }
    function bounce_drop10() {
        ball1.animate({cy:470 , cx: 450}, 600, 'ease-in', bounce_up10)

    }

    function bounce_up10() {
        ball1.animate({cy: 50 , cx: 350}, 600, 'ease-out', bounce_drop11);
    }
    function bounce_drop11() {
        ball1.animate({cy:470 , cx: 250}, 600, 'ease-in', bounce_up11)

    }

    function bounce_up11() {
        ball1.animate({cy: 50 , cx: 150}, 600, 'ease-out', bounce_drop12);
    }
    function bounce_drop12() {
        ball1.animate({cy:470 , cx: 50}, 600, 'ease-in', bounce_up12)

    }

    function bounce_up12() {
        ball1.animate({cy: 50 , cx: 150}, 600, 'ease-out', bounce_drop13);
    }
    function bounce_drop13() {
        ball1.animate({cy:470 , cx: 250}, 600, 'ease-in', bounce_up13)

    }

    function bounce_up13() {
        ball1.animate({cy: 50 , cx: 350}, 1000, 'ease-out', bounce_drop14);

    }
    function bounce_drop14() {
        ball1.animate({cy:470 , cx: 450}, 1000, 'ease-in', bounce_up14)

    }

    function bounce_up14() {
        ball1.animate({cy: 50 , cx: 550}, 1000, 'ease-out', bounce_drop15);
    }

    function bounce_drop15() {
        ball1.animate({cy:300 , cx: 600}, 500, 'ease-in', bounce_drop3)

    }

   
    bounce_drop3();

    
            
    
    
        
    bounce_drop3();

    }
    alert("Find and click on the right ball to win!");   
}