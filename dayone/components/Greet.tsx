import { Text, View } from 'react-native'

 interface GreetProps{
    name: string
}
export function Greet({name}:GreetProps){
    return (
        <View>
            <Text>Hello {name} </Text>
        </View>
    )
}