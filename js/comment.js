 // 1. set an event handler to the button
        document.getElementById('btn-post-comment').addEventListener('click', function(){
            // 2. get the text written in the comment text area
            const commentTextBox = document.getElementById('comment-text-box');
            
            const newComment = commentTextBox.value;
            
            // 3. get the parent node where to publish comment
            const commentContainer = document.getElementById('comment-container');
            console.log(commentContainer);
            
            // 4. create a comment p element and set the innerText
            const createElement = document.createElement('p');
            createElement.classList.add('comment')
            createElement.innerText = newComment;            
            
            // 5. append the new p element to the parent node
            commentContainer.appendChild(createElement);

            // 6. clean the text area
            commentTextBox.value = '';
        })