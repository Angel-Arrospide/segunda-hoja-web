// Datos de ejemplo de la simulación. En producción vendrían de una API.
window.SGH_DATA = {
  user: { name: "Lucía", campus: "UC3M Getafe" },
  // Hojas iniciales del árbol de la usuaria (libros con segunda vida)
  initialLeaves: 12,
  communityLeaves: 3214,
  levels: [
    { level: 1, name: "Semilla", from: 0 },
    { level: 2, name: "Brote", from: 5 },
    { level: 3, name: "Arbolito", from: 10 },
    { level: 4, name: "Árbol", from: 15 },
    { level: 5, name: "Bosque", from: 25 }
  ],
  conditions: ["Como nuevo", "Muy bueno", "Bueno", "Aceptable"],
  genres: ["Novela", "Clásicos", "Ensayo", "Manuales", "Teatro"],
  // Gastos de gestión para quien compra (IVA incl.) y comisión para quien vende
  buyerFee: 0.85,
  sellerCommission: 0.10,
  vat: 0.21,
  books: [
    { id: "niebla", title: "Niebla", author: "Miguel de Unamuno", genre: "Novela", price: 8.0, condition: "Muy bueno", note: "Algún subrayado a lápiz", color: "#7a2e3a", seller: "Carmen G.", sellerSales: 23, campus: "UC3M Getafe", isbn: "9788437604183", daysAgo: 0 },
    { id: "fundamentos-programacion", title: "Fundamentos de programación", author: "Manual universitario", genre: "Manuales", price: 12.0, condition: "Bueno", note: "Apuntes en los márgenes del tema 3", color: "#24375c", seller: "Javier M.", sellerSales: 7, campus: "UC3M Leganés", isbn: "9788448161118", daysAgo: 1 },
    { id: "introduccion-economia", title: "Introducción a la economía", author: "Manual universitario", genre: "Manuales", price: 9.5, condition: "Como nuevo", note: "Sin marcas", color: "#b5752b", seller: "Irene P.", sellerSales: 12, campus: "UC3M Getafe", isbn: "9788491810681", daysAgo: 1 },
    { id: "marianela", title: "Marianela", author: "Benito Pérez Galdós", genre: "Novela", price: 4.5, condition: "Bueno", note: "Lomo algo gastado", color: "#2e5a5e", seller: "Pablo R.", sellerSales: 4, campus: "UC3M Getafe", isbn: "9788437604459", daysAgo: 2 },
    { id: "fortunata-y-jacinta", title: "Fortunata y Jacinta", author: "Benito Pérez Galdós", genre: "Novela", price: 9.0, condition: "Muy bueno", note: "Edición en dos tomos", color: "#33465c", seller: "Carmen G.", sellerSales: 23, campus: "UC3M Getafe", isbn: "9788437607177", daysAgo: 3 },
    { id: "misericordia", title: "Misericordia", author: "Benito Pérez Galdós", genre: "Novela", price: 6.0, condition: "Muy bueno", note: "Sin marcas", color: "#7a2e3a", seller: "Lucas T.", sellerSales: 2, campus: "UC3M Colmenarejo", isbn: "9788420674810", daysAgo: 4 },
    { id: "dona-perfecta", title: "Doña Perfecta", author: "Benito Pérez Galdós", genre: "Novela", price: 5.0, condition: "Bueno", note: "Nombre del anterior dueño en la primera página", color: "#24375c", seller: "Marta S.", sellerSales: 9, campus: "UC3M Getafe", isbn: "9788437601854", daysAgo: 5 },
    { id: "tristana", title: "Tristana", author: "Benito Pérez Galdós", genre: "Novela", price: 4.0, condition: "Aceptable", note: "Tapa doblada", color: "#8c3a30", seller: "Pablo R.", sellerSales: 4, campus: "UC3M Getafe", isbn: "9788420674827", daysAgo: 6 },
    { id: "el-abuelo", title: "El abuelo", author: "Benito Pérez Galdós", genre: "Teatro", price: 5.5, condition: "Muy bueno", note: "Sin marcas", color: "#4f6b3a", seller: "Irene P.", sellerSales: 12, campus: "UC3M Getafe", isbn: "9788437626734", daysAgo: 7 },
    { id: "san-manuel-bueno", title: "San Manuel Bueno, mártir", author: "Miguel de Unamuno", genre: "Novela", price: 5.0, condition: "Como nuevo", note: "Sin marcas", color: "#33465c", seller: "Javier M.", sellerSales: 7, campus: "UC3M Leganés", isbn: "9788437601762", daysAgo: 8 },
    { id: "la-regenta", title: "La Regenta", author: "Clarín", genre: "Clásicos", price: 9.5, condition: "Bueno", note: "Algunas páginas amarillentas", color: "#4f6b3a", seller: "Marta S.", sellerSales: 9, campus: "UC3M Getafe", isbn: "9788437602004", daysAgo: 9 },
    { id: "la-tia-tula", title: "La tía Tula", author: "Miguel de Unamuno", genre: "Novela", price: 5.5, condition: "Muy bueno", note: "Sin marcas", color: "#5b4a8a", seller: "Lucas T.", sellerSales: 2, campus: "UC3M Colmenarejo", isbn: "9788437603490", daysAgo: 10 },
    { id: "el-arbol-de-la-ciencia", title: "El árbol de la ciencia", author: "Pío Baroja", genre: "Clásicos", price: 6.5, condition: "Bueno", note: "Subrayado con fluorescente", color: "#2e5a5e", seller: "Carmen G.", sellerSales: 23, campus: "UC3M Getafe", isbn: "9788420674254", daysAgo: 11 },
    { id: "el-mundo-de-sofia", title: "El mundo de Sofía", author: "Jostein Gaarder", genre: "Ensayo", price: 7.0, condition: "Aceptable", note: "Esquinas dobladas", color: "#b5752b", seller: "Pablo R.", sellerSales: 4, campus: "UC3M Getafe", isbn: "9788478443567", daysAgo: 12 }
  ],
  // Búsqueda simulada por ISBN al publicar
  isbnCatalog: {
    "9788437601489": { title: "El sí de las niñas", author: "Leandro Fernández de Moratín", genre: "Teatro" },
    "9788437604183": { title: "Niebla", author: "Miguel de Unamuno", genre: "Novela" },
    "9788420674254": { title: "El árbol de la ciencia", author: "Pío Baroja", genre: "Clásicos" },
    "9788437605272": { title: "Luces de bohemia", author: "Ramón del Valle-Inclán", genre: "Teatro" }
  }
};
