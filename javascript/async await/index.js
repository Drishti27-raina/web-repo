// async function github(){
//     try{
//     const response = await fetch('https://api.github.com/users');
//     if( !response.ok) {
//         throw new Error("data not found");
//     }
//     const data = await response.json();
//    const parent= document.getElementById("first");
//     for(let user of data){
//         const div = document.createElement("div");
//         div.classList.add("user");
//         const image=document.createElement("img");
//         image.src=user.avatar_url;
//         const name=document.createElement("h2");
//         name.textContent=user.login;
//         const profile=document.createElement("a");
//         profile.href=user.html_url;
//         profile.textContent="View Profile";
//         div.append(image,name,profile);
        
//         parent.append(div);
//     }
//     } catch (error) {
//         console.error("error");
//     }
// }


// github();
const array = [1, 2, 3, 4, 5];

console.log(typeof(array));