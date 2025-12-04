import { readData, writeData } from "./dbUtil.js";

export default {

    all: async () => {
        return await readData();
    },

    one: async (id) => {
        const products = await readData();
        const pId = Number(id);
        return products.find(product => product.id === pId);
    },

    add: async (newProduct) => {
        const data = await readData();
        data.push(newProduct);
        await writeData(data);
    },

    allofCategory: async (category) => {
        const products = await readData();
        return products.filter(product => product.category === category);
    }
};