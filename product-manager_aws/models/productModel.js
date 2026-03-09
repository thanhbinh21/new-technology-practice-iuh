const { dynamoDB } = require("../config/aws");
const TABLE = process.env.DYNAMO_TABLE;

exports.getAll = async () => {
    const data = await dynamoDB.scan({ TableName: TABLE }).promise();
    return data.Items;
};

exports.getById = async (id) => {
    const data = await dynamoDB.get({
        TableName: TABLE,
        Key: { ID: id }
    }).promise();
    return data.Item;
};

exports.create = async (product) => {
    return dynamoDB.put({
        TableName: TABLE,
        Item: product
    }).promise();
};

exports.update = async (product) => {
    return dynamoDB.put({
        TableName: TABLE,
        Item: product
    }).promise();
};

exports.delete = async (id) => {
    return dynamoDB.delete({
        TableName: TABLE,
        Key: { ID: id }
    }).promise();
};