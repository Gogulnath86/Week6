import { DatabaseConnection } from "./database";

export abstract class MySQLConnection implements DatabaseConnection {
    connect(): void {
        console.log("Connecting to MySQL database in mySQLConnection class...");
    }
    disconnect(): void {
        console.log("Disconnecting from MySQL database in mySQLConnection class...");
    }
    executeupdate(query: string): void {
        console.log(`Executing update query in mySQLConnection class: ${query}`);
    }

    executeQuery(query: string): void {
        console.log(`Executing MySQL query: ${query}`);
    }   
}
