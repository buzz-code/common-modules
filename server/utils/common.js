export function getListFromTable(table, user_id, idField = 'id', filter = {}) {
    return new table().where({ user_id })
        .where(filter)
        .query({ select: [idField, 'name'] })
        .fetchAll()
        .then(result => result.toJSON());
}

export function getDataToSave(data, columns) {
    return data.map((item) => {
        const value = {};
        columns.forEach((c, i) => {
            const key = c && typeof c === 'object' ? c.field : c;
            if (key) value[key] = item[i];
        });
        return value;
    });
}