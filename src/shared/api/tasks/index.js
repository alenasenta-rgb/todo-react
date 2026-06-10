import localAPI from "./local";
import serverAPI from "./server";

const isLocal = import.meta.env.VIYE_STATIC_BACKEND === 'true'

const tasksAPI = isLocal ? localAPI : serverAPI

export default tasksAPI