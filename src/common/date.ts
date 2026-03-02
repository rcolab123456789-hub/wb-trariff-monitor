const toFull = (number: number) => (number < 10) ? '0' + number : number.toString();

const getCurrentDate = () => {
    const date = new Date();
    return `${date.getFullYear()}-${toFull(date.getMonth() + 1)}-${toFull(date.getDate())}`;
}

const getCurrentDateTime = () => {
    const date = new Date();
    return `${getCurrentDate()} ${toFull(date.getHours())}:${toFull(date.getMinutes())}:${toFull(date.getSeconds())}`;
}

export { getCurrentDate, getCurrentDateTime };