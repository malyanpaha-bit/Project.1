document.addEventListener('DOMContentLoaded', () => {
  const ru = {
    'T-shirt with Tape Details':'Футболка с декоративными полосами','Skinny Fit Jeans':'Зауженные джинсы','Checkered Shirt':'Рубашка в клетку','Sleeve Striped T-shirt':'Футболка с полосатыми рукавами','Gradient Graphic T-shirt':'Футболка с градиентным принтом','Polo with Tipping Details':'Поло с контрастной отделкой','Black Striped T-shirt':'Чёрная футболка в полоску','Vertical Striped Shirt':'Рубашка в вертикальную полоску','Courage Graphic T-shirt':'Футболка с принтом Courage','Loose Fit Bermuda Shorts':'Свободные шорты-бермуды','Faded Skinny Jeans':'Зауженные джинсы с эффектом потёртости',
    'tshirts':'Футболки','shirts':'Рубашки','jeans':'Джинсы','shorts':'Шорты','casual':'Повседневный','formal':'Классический','gym':'Спортивный','party':'Для вечеринки','Small':'Маленький','Medium':'Средний','Large':'Большой','X-Large':'Очень большой','Olive Green':'Оливковый','Black':'Чёрный','Navy Blue':'Тёмно-синий','Khaki':'Хаки','Indigo Blue':'Индиго','Vintage Blue':'Винтажный синий','Jet Black':'Чёрный','Crimson Red':'Бордовый','Forest Green':'Лесной зелёный','Deep Navy':'Тёмно-синий','Orange Stripe':'Оранжевая полоска','Black Stripe':'Чёрная полоска','White Stripe':'Белая полоска','White':'Белый','Slate Grey':'Серый','Pastel Pink':'Пастельно-розовый','Wine Red':'Винный','Royal Navy':'Королевский синий','Onyx Black':'Чёрный оникс','Midnight Black':'Чёрный','Charcoal Grey':'Графитовый','Sage Green':'Шалфейный','Sky Blue':'Небесно-голубой','Dusty Rose':'Пыльная роза','Sunset Orange':'Оранжевый','Deep Teal':'Бирюзовый','Pitch Black':'Угольный','Ocean Blue':'Океанский синий','Safari Khaki':'Песочный','Washed Black':'Выцветший чёрный','Faded Blue':'Выцветший синий','Smoky Charcoal':'Дымчатый графит'
  };
  const translate = value => ru[value] || value;
  document.documentElement.lang = 'ru';
  document.querySelectorAll('.product-card').forEach(card => {
    const p = (window.PRODUCTS || []).find(x => x.id === Number(card.dataset.productId));
    if (!p) return;
    const title = card.querySelector('h3 a');
    if (title) title.textContent = translate(p.title);
    const heading = card.querySelector('h3');
    if (heading && !title) heading.textContent = translate(p.title);
  });
  const modalMarkup = `
  <div class="modal" id="modal-product" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="modal__overlay"></div>
    <div class="modal__dialog product-modal__dialog">
      <button class="modal__close" type="button" aria-label="Закрыть">&times;</button>
      <div class="product-modal">
        <div class="product-modal__image-wrap"><img id="product-modal-image" src="" alt=""></div>
        <div class="product-modal__details">
          <p class="product-modal__category" id="product-modal-category"></p>
          <h2 class="modal__title" id="product-modal-title"></h2>
          <p class="product-modal__rating">★★★★★ <span id="product-modal-rating"></span></p>
          <p class="product-modal__price" id="product-modal-price"></p>
          <p class="product-modal__description" id="product-modal-description"></p>
          <div class="product-modal__option"><span>Цвет: <b id="product-modal-color-name"></b></span><div id="product-modal-colors" class="product-modal__swatches"></div></div>
          <div class="product-modal__option"><span>Размер</span><div id="product-modal-sizes" class="product-modal__sizes"></div></div>
          <div class="product-modal__actions"><div class="product-modal__qty"><button type="button" id="product-qty-minus">−</button><span id="product-qty">1</span><button type="button" id="product-qty-plus">+</button></div><button class="btn" type="button" id="product-add-cart">Добавить в корзину</button></div>
        </div>
      </div>
    </div>
  </div>`;
  if (!document.getElementById('modal-product')) document.body.insertAdjacentHTML('beforeend', modalMarkup);
  const productModal = document.getElementById('modal-product');
  let activeProduct = null, colorIndex = 0, selectedSize = 'Средний', quantity = 1;
  const open = modal => { if (!modal) return; modal.classList.add('modal_open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open'); };
  const close = modal => { if (!modal) return; modal.classList.remove('modal_open'); modal.setAttribute('aria-hidden','true'); if (!document.querySelector('.modal_open')) document.body.classList.remove('modal-open'); };
  const fillProduct = product => {
    activeProduct = product; colorIndex = 0; quantity = 1;
    document.getElementById('product-modal-title').textContent = translate(product.title);
    document.getElementById('product-modal-category').textContent = translate(product.category);
    document.getElementById('product-modal-rating').textContent = `${product.rating}/5`;
    document.getElementById('product-modal-price').textContent = `$${product.price}${product.oldPrice ? `  $${product.oldPrice}` : ''}`;
    document.getElementById('product-modal-description').textContent = product.description;
    document.getElementById('product-qty').textContent = '1';
    const colors = document.getElementById('product-modal-colors'); colors.replaceChildren();
    (product.colors || []).forEach((color, i) => { const b=document.createElement('button'); b.type='button'; b.className='product-modal__swatch'+(i===0?' active':''); b.style.background=color.hex; b.title=translate(color.name); b.setAttribute('aria-label',translate(color.name)); b.addEventListener('click',()=>{colorIndex=i; colors.querySelectorAll('button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); updateImage();}); colors.appendChild(b); });
    const sizes = document.getElementById('product-modal-sizes'); sizes.replaceChildren();
    (product.sizes || []).forEach((size,i)=>{const b=document.createElement('button');b.type='button';b.textContent=translate(size);b.className=i===Math.min(1,product.sizes.length-1)?'active':'';if(b.classList.contains('active'))selectedSize=translate(size);b.addEventListener('click',()=>{sizes.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');selectedSize=translate(size);});sizes.appendChild(b);});
    updateImage();
  };
  const updateImage = () => { const color=activeProduct?.colors?.[colorIndex]; const img=document.getElementById('product-modal-image'); if(activeProduct&&img){img.src=color?.image||activeProduct.image;img.alt=translate(activeProduct.title);} document.getElementById('product-modal-color-name').textContent=color?translate(color.name):'—'; };
  document.addEventListener('click', event => {
    const productLink = event.target.closest('.product-card__media, .product-card h3 a');
    if (productLink) { const card=productLink.closest('.product-card'); const p=(window.PRODUCTS||[]).find(x=>x.id===Number(card?.dataset.productId)); if(p){event.preventDefault();fillProduct(p);open(productModal);} }
    if (event.target.closest('.modal__close,.modal__overlay')) close(event.target.closest('.modal'));
    const account=event.target.closest('#account-btn, a[href="login.html"], a[href="#modal-auth"]');
    if(account && document.getElementById('modal-auth')) { event.preventDefault(); open(document.getElementById('modal-auth')); }
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal_open').forEach(close);});
  document.getElementById('product-qty-minus').addEventListener('click',()=>{quantity=Math.max(1,quantity-1);document.getElementById('product-qty').textContent=quantity;});
  document.getElementById('product-qty-plus').addEventListener('click',()=>{quantity++;document.getElementById('product-qty').textContent=quantity;});
  document.getElementById('product-add-cart').addEventListener('click',()=>{if(!activeProduct)return;if(typeof addToCart==='function'){const color=activeProduct.colors?.[colorIndex]||null;const rawSize=activeProduct.sizes?.find(s=>translate(s)===selectedSize)||activeProduct.sizes?.[0]||'Medium';addToCart(activeProduct.id,quantity,rawSize,color);close(productModal);}});
  const auth=document.getElementById('modal-auth');
  if(auth){
    const loginTab=document.getElementById('tab-login'), regTab=document.getElementById('tab-register');
    const loginForm=document.getElementById('modal-login-form'), regForm=document.getElementById('modal-register-form');
    const switchTab=register=>{loginForm?.classList.toggle('form_hidden',register);regForm?.classList.toggle('form_hidden',!register);loginTab?.classList.toggle('modal-tabs__btn_active',!register);regTab?.classList.toggle('modal-tabs__btn_active',register);};
    loginTab?.addEventListener('click',()=>switchTab(false));regTab?.addEventListener('click',()=>switchTab(true));
    const renderUser=()=>{let u;try{u=JSON.parse(localStorage.getItem('shopco_user')||'null');}catch(e){}const name=document.getElementById('user-display-name');if(name&&u)name.textContent=u.name||u.email;};
    loginForm?.addEventListener('submit',e=>{e.preventDefault();const email=document.getElementById('modal-email').value.trim(),password=document.getElementById('modal-password').value;const error=document.getElementById('modal-login-error');if(!email||password.length<6){error.textContent='Введите корректную почту и пароль не короче 6 символов.';error.style.display='block';return;}localStorage.setItem('shopco_user',JSON.stringify({email}));localStorage.setItem('shop-user',JSON.stringify({email}));error.style.display='none';renderUser();close(auth);});
    regForm?.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('modal-reg-name').value.trim(),email=document.getElementById('modal-reg-email').value.trim(),password=document.getElementById('modal-reg-password').value;const error=document.getElementById('modal-register-error');if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||password.length<6){error.textContent='Проверьте имя, адрес электронной почты и пароль (не менее 6 символов).';error.style.display='block';return;}localStorage.setItem('shopco_user',JSON.stringify({name,email}));localStorage.setItem('shop-user',JSON.stringify({name,email}));error.style.display='none';renderUser();close(auth);});
    document.getElementById('modal-logout-btn')?.addEventListener('click',()=>{localStorage.removeItem('shopco_user');localStorage.removeItem('shop-user');renderUser();close(auth);});
    document.getElementById('modal-auth-close')?.addEventListener('click',()=>close(auth));
    renderUser();
  }
  document.querySelectorAll('.announcement a').forEach(a=>{if(auth)a.addEventListener('click',e=>{e.preventDefault();open(auth);switchAuthRegister();});});
  function switchAuthRegister(){document.getElementById('tab-register')?.click();}
});
