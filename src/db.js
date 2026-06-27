// const { PrismaClient } = require('@prisma/client')
// const prisma = require("../db");
// const prisma = new PrismaClient()

// module.exports = prisma

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

module.exports = prisma;