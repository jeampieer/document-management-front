export const transformKeys = <T>(obj: T): T => {
	if (typeof obj !== "object" || obj === null) {
		return obj; // Si el parámetro no es un objeto, se retorna tal cual.
	}

	// Creamos un nuevo objeto donde almacenaremos las claves transformadas.
	const transformedObj: Partial<T> = {};

	for (const key in obj) {
		if (Object.prototype.hasOwnProperty.call(obj, key)) {
			// Si la clave contiene el guion bajo "_", lo reemplazamos por una letra en mayúscula.
			const newKey = key.replace(/_./g, (match) =>
				match.charAt(1).toUpperCase()
			);
			transformedObj[newKey as keyof T] = obj[key]; // Recursivamente transformamos las claves internas.
		}
	}

	return transformedObj as T;
};


interface MyObject {
    [key: string]: any;
}

export const getObjectFieldsWithPrefix = (obj: MyObject, prefix: string): MyObject => {
    return Object.entries(obj)
        .filter(([key]) => key.startsWith(prefix))
        .reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
        }, {} as MyObject); // Asegurar que el objeto acumulador tenga el tipo MyObject
};