export function ArrangeDataIntoBtm(data, target) {
    const newData = data.filter((task) => task.id !== target.id);

    newData.push(target);
    return newData;
}

export function ArrangeDataIntoTop(data, target) {
    const newData = data.filter((task) => task.id !== target.id);

    newData.unshift(target);
    return newData;
}