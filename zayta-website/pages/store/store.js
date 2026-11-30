(() => {
  const products = window.ZAYTA_PRODUCTS;
  if (!products) throw new Error('Store product data did not load.');
  const productBase = new URL('./', document.currentScript.src);

  const whatsappLink = product => {
    const message = `Hi, I am interested in purchasing ${product.title}. Please share the payment details.`;
    return `https://wa.me/${products.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };
  const makeCard = (product, kind) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const image = document.createElement('img');
    image.className = 'product-image';
    image.src = product.image;
    image.alt = product.title;
    image.loading = 'lazy';
    card.append(image);

    const content = document.createElement('div');
    content.className = 'product-content';
    const label = document.createElement('span');
    label.className = 'mono';
    label.textContent = kind === 'book' ? `BOOK · ${product.author}` : 'ONLINE COURSE';
    content.append(label);

    const title = document.createElement('h3');
    title.textContent = product.title;
    content.append(title);
    if (kind === 'course') {
      const price = document.createElement('p');
      price.className = 'product-price';
      price.textContent = `₹${product.price.toLocaleString('en-IN')}`;
      content.append(price);
    }

    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = product.description;
    content.append(description);

    const actions = document.createElement('div');
    actions.className = 'product-actions';
    const details = document.createElement('a');
    details.className = 'btn g';
    details.href = kind === 'book'
      ? `books/${product.id}.html`
      : `courses/${product.id}.html`;
    details.textContent = 'View More';
    actions.append(details);

    const buy = document.createElement('a');
    buy.className = 'btn p';
    buy.href = whatsappLink(product);
    buy.target = '_blank';
    buy.rel = 'noopener noreferrer';
    buy.textContent = 'Buy Now';
    actions.append(buy);

    content.append(actions);
    card.append(content);
    return card;
  };

  const bookList = document.querySelector('#book-list');
  const courseList = document.querySelector('#course-list');
  if (bookList) products.books.forEach(product => bookList.append(makeCard(product, 'book')));
  if (courseList) products.courses.forEach(product => courseList.append(makeCard(product, 'course')));

  const detail = document.querySelector('[data-product-id]');
  if (!detail) return;
  const product = [...products.books, ...products.courses].find(item => item.id === detail.dataset.productId);
  if (!product) throw new Error(`No store product is configured for "${detail.dataset.productId}".`);

  const book = products.books.includes(product);
  document.title = `${product.title} | ZAYTA ${book ? 'Books' : 'Courses'}`;
  detail.querySelectorAll('[data-field]').forEach(element => {
    const value = product[element.dataset.field];
    if (typeof value === 'string') element.textContent = value;
  });
  const image = detail.querySelector('[data-product-image]');
  image.src = new URL(product.image, productBase).href;
  image.alt = product.title;
  detail.querySelectorAll('[data-price]').forEach(element => {
    element.hidden = book;
    if (!book) element.textContent = `₹${product.price.toLocaleString('en-IN')}`;
  });
  detail.querySelectorAll('[data-list]').forEach(list => {
    list.replaceChildren();
    (product[list.dataset.list] || []).forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      list.append(li);
    });
  });
  detail.querySelectorAll('[data-buy]').forEach(button => {
    button.href = whatsappLink(product);
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  });
})();
