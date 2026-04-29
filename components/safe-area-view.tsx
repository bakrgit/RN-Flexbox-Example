import { SafeAreaView } from "react-native-safe-area-context";

export const CustomSafeAreaView = ({ children ,backgroundColor = "#f5f5f5" }: { children: React.ReactNode; backgroundColor?: string }) => {
return (
    <SafeAreaView style={{ flex: 1, backgroundColor: backgroundColor, padding: 20 }}>
        {children}
    </SafeAreaView>
)

}