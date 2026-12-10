import type { RowDataPacket } from "mysql2";

export interface Planet extends RowDataPacket {
    id: number;
    name: string;
    description: string;
}