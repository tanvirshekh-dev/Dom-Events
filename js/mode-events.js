 // document.getElementById('click-hare-btn')
        // .addEventListener('mouseenter', function(){
        //     console.log('use the key');
        // })
        // document.getElementById('click-hare-btn')
        // .addEventListener('mouseover', function(){
        //     console.log('use the key');
        // })
        //  document.getElementById('click-hare-btn')
        // .addEventListener('mouseout', function(){
        //     console.log('use the key');
        // })
        // document.getElementById('user-name')
        // .addEventListener('focus', function(){
        //     console.log('write your name');
        // });

        // document.getElementById('user-email')
        // .addEventListener('focus', function(){
        //     console.log('write your email');
        // })

        // document.getElementById('user-name')
        // .addEventListener('blur', function(){
        //     console.log('user write her name');
        // });

        // document.getElementById('user-email')
        // .addEventListener('blur', function(){
        //     console.log('user write her email');
        // })

         document.getElementById('user-name')
        .addEventListener('keydown', function(event){
            console.log('typing', event.target.value);
        });

         document.getElementById('user-name')
        .addEventListener('keyup', function(event){
            console.log('typing', event.target.value);
        });