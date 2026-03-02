class Env {
    public static get(key: string) {
        const result = process.env[key];
        if (!result)
            throw Error(`${key} не существует`);
        return result;
    }
}

export default Env;