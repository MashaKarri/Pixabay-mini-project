let t=document.querySelector(".search-form"),e=document.querySelector(".gallery"),a=document.querySelector(".load-btn"),s=1,i="",l=async()=>{try{let t=await fetch(`https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${i}&page=${s}&per_page=12&key=53845698-f250b2b7bdd1c371dc84d74dd`);return(await t.json()).hits}catch(t){return console.log(t),[]}};async function n(t=[]){try{let a=t.map(({webformatURL:t,tags:e,likes:a,views:s,comments:i,downloads:l})=>`
        <li class="list-item">
          <div class="photo-card">
            <img src="${t}" alt="${e}" />
            <div class="stats">
              <p class="stats-item">
                <i class="material-icons">thumb_up</i>
                ${a}
              </p>
              <p class="stats-item">
                <i class="material-icons">visibility</i>
                ${s}
              </p>
              <p class="stats-item">
                <i class="material-icons">comment</i>
                ${i}
              </p>
              <p class="stats-item">
                <i class="material-icons">cloud_download</i>
                ${l}
              </p>
            </div>
          </div>
        </li>
      `).join("");e.insertAdjacentHTML("beforeend",a)}catch(t){console.log(t)}}t.addEventListener("submit",async t=>{if(t.preventDefault(),!(i=t.target.elements.query.value.trim()))return;s=1,e.innerHTML="",a.style.display="none";let o=await l();if(!o.length){e.innerHTML='<p class="no-result">Nothing found</p>',t.target.reset();return}await n(o),12===o.length&&(a.style.display="block"),t.target.reset()}),a.addEventListener("click",async()=>{s+=1;let t=await l();await n(t);let i=e.lastElementChild;i&&i.scrollIntoView({behavior:"smooth",block:"end"}),t.length<12&&(a.style.display="none")});
//# sourceMappingURL=Pixabay-mini-project.0fe49f32.js.map
