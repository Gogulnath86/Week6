export interface DatabaseConnection {
    connect(): void;
    disconnect(): void;
    executeupdate(query: string): void;
}
