import {
    HubConnectionBuilder,
    LogLevel
} from "@microsoft/signalr";
import { API_BASE_URL } from "./axios";

const HUB_URL = API_BASE_URL+"/hubs/products";

export const productConnection =
    new HubConnectionBuilder()
        .withUrl(HUB_URL)
        .withAutomaticReconnect()
        .configureLogging(LogLevel.Information)
        .build();