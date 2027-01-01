import {test, expect} from "@playwright/test";

import { DatabaseImpl } from "./databaseimpl";
import { MySQLConnection } from "./mysqlconnection";

test("should connect to the database", async () => {
    const db = new DatabaseImpl();
    db.connect();
});

test("should disconnect from the database", async () => {
    const db = new DatabaseImpl();
    db.connect();
    db.disconnect();
});

test("should execute an update query", async () => {
    const db = new DatabaseImpl();
    db.connect();
    db.executeupdate("UPDATE users SET name = 'John' WHERE id = 1");
    db.disconnect();
});

test("should execute an execute query", async () => {
    const db = new DatabaseImpl();
    db.connect();
    db.executeQuery("SELECT * FROM users WHERE id = 2");
    db.disconnect();
});
