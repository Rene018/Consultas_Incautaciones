use("Incautaciones");

db.IncautacionesRaw.aggregate([
  {
    $group: {
      _id: "$COD_MUNI",
      municipio: { $first: "$MUNICIPIO" },
      cod_depto: { $first: "$COD_DEPTO" },
    },
  },
  {
    $lookup: {
      from: "Departamento",
      localField: "cod_depto",
      foreignField: "cod_depto",
      as: "departamento_info",
    },
  },
  { $unwind: "$departamento_info" },
  {
    $project: {
      _id: 0,
      cod_muni: "$_id",
      municipio: 1,
      departamento: "$departamento_info._id",
    },
  },
  { $out: "Municipios" },
]);

db.IncautacionesRaw.aggregate([
  {
    $group: {
      _id: "$UNIDAD",
    },
  },
  {
    $project: {
      _id: 0,
      unidad: "$_id",
    },
  },
  { $out: "Unidad" },
]);

db.IncautacionesRaw.aggregate([
  {
    $addFields: {
      fecha_hecho: {
        $dateFromString: {
          dateString: "$FECHA HECHO",
          format: "%d/%m/%Y",
          timezone: "UTC",
        },
      },
    },
  },
  { $limit: 1000 },
  {
    $lookup: {
      from: "Unidad",
      localField: "UNIDAD",
      foreignField: "unidad",
      as: "unidadInfo",
    },
  },
  {
    $lookup: {
      from: "Municipios",
      localField: "COD_MUNI",
      foreignField: "cod_muni",
      as: "municipioInfo",
    },
  },
  { $unwind: "$municipioInfo" },
  { $unwind: "$unidadInfo" },
  {
    $project: {
      _id: 0,
      fecha_hecho: 1,
      id_municipio: "$municipioInfo._id",
      id_unidad: "$unidadInfo._id",
      cantidad: "$CANTIDAD",
    },
  },
  { $out: "Incautaciones" },
]);