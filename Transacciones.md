# Ejercicios de MongoDB con Transacciones

---

## Ejercicios básicos

### 1. Encuentra todos los municipios que empiezan por “San”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^San/ });
session.commitTransaction();
session.endSession();
```

### 2. Lista los municipios que terminan en “ito”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /ito$/ });
session.commitTransaction();
session.endSession();
```

### 3. Busca los municipios cuyo nombre contenga la palabra “Valle”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /Valle/ });
session.commitTransaction();
session.endSession();
```

### 4. Devuelve los municipios cuyo nombre empiece por vocal.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^[AEIOUaeiou]/ });
session.commitTransaction();
session.endSession();
```

### 5. Filtra los municipios que terminen en “al” o “el”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /(al|el)$/ });
session.commitTransaction();
session.endSession();
```

---

## Ejercicios intermedios

### 6. Encuentra los municipios cuyo nombre contenga dos vocales seguidas.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /[aeiou]{2}/i });
session.commitTransaction();
session.endSession();
```

### 7. Obtén todos los municipios con nombres que contengan la letra “z”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /z/i });
session.commitTransaction();
session.endSession();
```

### 8. Lista los municipios que empiecen con “Santa” y tengan cualquier cosa después.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^Santa.*/ });
session.commitTransaction();
session.endSession();
```

### 9. Encuentra municipios cuyo nombre tenga exactamente 6 letras.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^.{6}$/ });
session.commitTransaction();
session.endSession();
```

### 10. Filtra los municipios cuyo nombre tenga 2 palabras.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^\S+\s+\S+/ });
session.commitTransaction();
session.endSession();
```

---

## Ejercicios avanzados

### 11. Encuentra municipios cuyos nombres terminen en “ito” o “ita”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /(ito|ita)$/ });
session.commitTransaction();
session.endSession();
```

### 12. Lista los municipios que contengan la sílaba “gua” en cualquier posición.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /gua/i });
session.commitTransaction();
session.endSession();
```

### 13. Devuelve los municipios que empiecen por “Puerto” y terminen en “o”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^Puerto.*o$/ });
session.commitTransaction();
session.endSession();
```

### 14. Encuentra municipios con nombres que tengan más de 10 caracteres.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^.{11,}$/ });
session.commitTransaction();
session.endSession();
```

### 15. Busca municipios que no contengan vocales.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Municipios.find({ nombre: /^[^aeiouAEIOU]+$/ });
session.commitTransaction();
session.endSession();
```

---

## Ejercicios aplicados a pipelines

### 16. Muestra la cantidad total incautada en municipios que empiezan con “La”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Incautaciones.aggregate([
  { $match: { municipio: /^La/ } },
  { $group: { _id: null, total: { $sum: "$cantidad" } } }
]);
session.commitTransaction();
session.endSession();
```

### 17. Calcula el total de incautaciones en municipios cuyo nombre termine en “co”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Incautaciones.aggregate([
  { $match: { municipio: /co$/ } },
  { $group: { _id: null, total: { $sum: "$cantidad" } } }
]);
session.commitTransaction();
session.endSession();
```

### 18. Obtén el top 5 de municipios con más incautaciones cuyo nombre contenga la letra “y”.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Incautaciones.aggregate([
  { $match: { municipio: /y/i } },
  { $group: { _id: "$municipio", total: { $sum: "$cantidad" } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]);
session.commitTransaction();
session.endSession();
```

### 19. Encuentra los municipios que empiecen por “San” y agrupa la cantidad incautada por año.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Incautaciones.aggregate([
  { $match: { municipio: /^San/ } },
  { $group: { _id: { municipio: "$municipio", anio: { $year: "$fecha" } }, total: { $sum: "$cantidad" } } },
  { $sort: { "_id.anio": 1 } }
]);
session.commitTransaction();
session.endSession();
```

### 20. Lista los departamentos que tengan al menos un municipio cuyo nombre termine en “ito” o “ita”, y muestra la cantidad total incautada en ellos.
```js
session = db.getMongo().startSession();
session.startTransaction();
db.Incautaciones.aggregate([
  { $match: { municipio: /(ito|ita)$/ } },
  { $lookup: { from: "Departamentos", localField: "departamento_id", foreignField: "_id", as: "departamento" } },
  { $unwind: "$departamento" },
  { $group: { _id: "$departamento.nombre", total: { $sum: "$cantidad" } } },
  { $sort: { total: -1 } }
]);
session.commitTransaction();
session.endSession();
```
