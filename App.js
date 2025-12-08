import Content from "./components/Content";
import { SQLiteProvider } from "expo-sqlite";
import { getDB } from "./db/db";

export default function App() {
  return (
    <SQLiteProvider
    databaseName="ShopList.db"
    onInit={getDB}
    >
    <Content />
    </SQLiteProvider>
  );
}
