// часть задач было трудновато решить, приходилось гуглить, особенно долго сидел над 2 задачей, решил ее самой последней

// первая
const analyzeBookSales1 = (booksArray) => {
  let result = booksArray.reduce((sum, { price }) => {
    return (sum += price);
  }, 0);
  return result;
};

// вторая
const analyzeBookSales2 = (booksArray) => {
  const result = booksArray.reduce((acc, book) => {
    if (book.category in acc) {
      acc[book.category] += 1;
    } else {
      acc[book.category] = 1;
    }
    return acc;
  }, {});

  return Object.entries(result).map(([category, count]) => ({
    category,
    count,
  }));
};

// третья
const analyzeBookSales3 = (booksArray) => {
  return booksArray
    .sort((a, b) => b.price - a.price)
    .slice(0, 1)
    .map(({ title, price }) => {
      return {
        title,
        price,
      };
    });
};

// четвертая
const isAge = (people) => {
  return people.filter((user) => user.age >= 18);
};

// пятая
const arrayLength = (arrays) => {
  return arrays.filter((array) => array.length >= 2);
};

// шестая
const reformDates = (dates) => {
  return dates.map((date) => date.toLocaleDateString());
};

// седьмая
const reformArrays = (arrays) => {
  return arrays.map((array) => array.toLocaleString());
};

// восьмая
const getBooksByGenre = (books, genre) => {
  return books
    .filter(({ genres }) => genres.includes(genre))
    .map(({ title }) => title);
};

// девятая
const reformArrayOfUsers = (people) => {
  return people
    .filter(({ age }) => age >= 18)
    .map(({ name }) => name.toUpperCase());
};

// десятая
const groupSumBy = (items, groupKey, valueKey) => {
  return items.reduce((acc, item) => {
    if (item[groupKey] in acc) {
      acc[item[groupKey]] += item[valueKey];
    } else {
      acc[item[groupKey]] = item[valueKey];
    }
    return acc;
  }, {});
};

// одиннадцатая
const filter = (students) => {
  return students
    .map(({ name, grades }) => {
      let score =
        grades.reduce((acc, grade) => (acc += grade), 0) / grades.length;
      return { name, score };
    })
    .filter(({ score }) => score >= 4)
    .map((student) => student.name);
};

// двеннадцатая
const tagsSum = (posts) => {
  let tags = posts.map(({ tags }) => tags).flat();
  return tags.reduce((acc, tag) => {
    if (tag in acc) {
      acc[tag] += 1;
    } else {
      acc[tag] = 1;
    }
    return acc;
  }, {});
};

// тринадцатая
const movieFilter = (movies) => {
  return movies
    .filter((movie) => movie.rating >= 8)
    .sort((a, b) => a.year - b.year)
    .map((movie) => movie.title);
};

// четырнадцатая
const adminArray = (users) => {
  return users
    .filter((user) => user.role === "admin")
    .map((user) => user.email);
};

// пятнадцатая
const groupById = (users) => {
  let result = {};
  users.forEach((user) => (result[user.id] = user));

  return result;
};

// шестнадцатая
const productsFilter = (products) => {
  return products
    .filter((product) => product.active)
    .sort((a, b) => b.price - a.price)
    .slice(0, 3)
    .map((product) => product.title);
};

// семнадцатая
// Невозможно решить, входные данные дублируются с предыдущей задачей

// восемнадцатая
const routeTotals = (routes, minSegments) => {
  return routes
    .filter((route) => route.segments.length >= minSegments)
    .map((route) => {
      const total = route.segments.reduce(
        (total, segment) => (total += segment.distance),
        0
      );
      return {
        id: route.id,
        total: total,
      };
    });
};

// девятнадцатая
const allLowStockAreExpensive = (inventory, lowStockThreshold, minPrice) => {
  return inventory.every(
    (item) => item.stock < lowStockThreshold && item.price > minPrice
  );
};

// двадцатая
const balanceByType = (tx, typeKey, amountKey) => {
  let result = tx.reduce((acc, item) => {
    if (item[typeKey] in acc) {
      acc[item[typeKey]] += item[amountKey];
    } else {
      acc[item[typeKey]] = item[amountKey];
    }
    return acc;
  }, {});

  result.total = (result.income ?? 0) - (result.expense ?? 0);

  return result;
};
