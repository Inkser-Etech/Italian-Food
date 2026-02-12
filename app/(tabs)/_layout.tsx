import { Stack } from 'expo-router';

// layout ช่องทางสำหรับหน้าทั้งหมดในโฟลเดอร์ (tabs)
export default function Layout(){
  return <Stack
    screenOptions={{
        headerStyle: { backgroundColor: '#e16c0b'},
        headerTintColor: '#fff',
       headerTitleAlign: 'center',
    }}
/>
}