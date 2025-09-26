var bgimg;

function submit() {
    var title = document.getElementById('title')
    var description = document.getElementById('description')
    console.log(bgimg);
    


    if (title.value.trim() && description.value.trim()) {
        var post = document.getElementById("post")
       
        
        post.innerHTML += `
         <div class="card mb-3">
        
        <div class="card-header">
                <b>@Post</b>
                </div>
                <div style="background-image: url(${bgimg})" class="card-body">
                    <figure>
                        <blockquote class="blockquote">
                            <p>${title.value}</p>
                        </blockquote>
                        <figcaption class="blockquote-footer">
                            ${description.value}
                        </figcaption>
                    </figure>
                </div>
                </div>
                
        `
        title.value = ""
        description.value = ""

    } else {
        alert("Enter a valid post")
    }

}


function select(src) {
    var image = document.getElementsByClassName('imag')
    bgimg = src

    for (let i = 0; i < image.length; i++) {
        image[i].className = 'imag'
       
    }
    event.target.className += ' selected'

}
