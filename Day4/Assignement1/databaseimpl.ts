import { DatabaseConnection } from "./database";
import { MySQLConnection } from "./mysqlconnection";

export class DatabaseImpl extends MySQLConnection implements DatabaseConnection {
    connect(): void {
        // Implementation for connecting to the database
        console.log("Connecting to the database...");
    }

    disconnect(): void {
        // Implementation for disconnecting from the database
        console.log("Disconnecting from the database...");
    }

    executeupdate(query: string): void {
        // Implementation for executing an update query
        console.log(`Executing update query: ${query}`);
    }
}
